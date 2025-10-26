const express = require('express');
const router = express.Router();
const Entry = require('../models/Entry');
const Sentiment = require('sentiment');
const sentiment = new Sentiment();

// Helper to map sentiment score to emotion label
function mapScoreToEmotion(score, text) {
  // Basic mapping: score > 1 => happy, score < -1 => sad or angry, otherwise neutral
  // Make a small rule to detect anger: very negative scores or presence of angry words
  const angerWords = ['angry','hate','fury','furious','rage','annoyed','annoying','furious','irritat'];
  const lower = text.toLowerCase();
  const hasAnger = angerWords.some(w => lower.includes(w));

  if (score > 1) return 'happy';
  if (score <= -2 || (score < 0 && hasAnger)) return 'angry';
  if (score < -1) return 'sad';
  return 'neutral';
}

// GET /api/entries
router.get('/', async (req, res) => {
  try {
    const entries = await Entry.find().sort({ date: -1, createdAt: -1 });
    res.json(entries);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch entries' });
  }
});

// POST /api/entries
router.post('/', async (req, res) => {
  try {
    const { date, text } = req.body;
    if (!date || !text) return res.status(400).json({ error: 'date and text are required' });

    const analysis = sentiment.analyze(text);
    const score = analysis.score || 0;
    const emotion = mapScoreToEmotion(score, text);

    const entry = new Entry({ date, text, emotion, score });
    await entry.save();
    res.status(201).json(entry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create entry' });
  }
});

// PUT /api/entries/:id
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { date, text } = req.body;
    if (!date || !text) return res.status(400).json({ error: 'date and text are required' });

    const analysis = sentiment.analyze(text);
    const score = analysis.score || 0;
    const emotion = mapScoreToEmotion(score, text);

    const entry = await Entry.findByIdAndUpdate(id, { date, text, emotion, score }, { new: true });
    if (!entry) return res.status(404).json({ error: 'Entry not found' });
    res.json(entry);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update entry' });
  }
});

// DELETE /api/entries/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const entry = await Entry.findByIdAndDelete(id);
    if (!entry) return res.status(404).json({ error: 'Entry not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete entry' });
  }
});

module.exports = router;