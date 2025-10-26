import React, { useEffect, useState } from 'react';
import api from '../api';

// Map emotion to emoji and color
const EMOTION_META = {
  happy: { emoji: '😊', color: 'success' },
  sad: { emoji: '😢', color: 'primary' },
  angry: { emoji: '😠', color: 'danger' },
  neutral: { emoji: '😐', color: 'secondary' }
};

export default function EntryList() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await api.get('/entries');
      setEntries(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    const handler = () => load();
    window.addEventListener('entries:changed', handler);
    return () => window.removeEventListener('entries:changed', handler);
  }, []);

  async function handleDelete(id) {
    if (!window.confirm('Delete this entry?')) return;
    try {
      await api.delete(`/entries/${id}`);
      setEntries(prev => prev.filter(e => e._id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete');
    }
  }

  if (loading) return <div>Loading entries...</div>;
  if (!entries.length) return <div className="text-muted">No entries yet.</div>;

  return (
    <div>
      <h4>Entries</h4>
      <div className="list-group">
        {entries.map(entry => {
          const meta = EMOTION_META[entry.emotion] || EMOTION_META.neutral;
          return (
            <div key={entry._id} className="list-group-item">
              <div className="d-flex justify-content-between">
                <div>
                  <strong>{entry.date}</strong>
                  <div className="small text-muted">score: {entry.score}</div>
                </div>
                <div>
                  <span className={`badge bg-${meta.color} me-2`}>{meta.emoji} {entry.emotion}</span>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(entry._id)}>Delete</button>
                </div>
              </div>
              <p className="mt-2 mb-0" style={{ whiteSpace: 'pre-wrap' }}>{entry.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}