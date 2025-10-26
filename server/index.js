const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const entriesRouter = require('./routes/entries');

const app = express();

// Middlewares
app.use(cors()); // allow requests from frontend
app.use(express.json()); // parse JSON bodies

// Replace with your MongoDB URI or set the MONGO_URI env variable
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/emotion-diary';

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/entries', entriesRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Emotion Diary backend running on port ${PORT}`);
});