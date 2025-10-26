import React, { useState } from 'react';
import api from '../api';

// Small helper to get today's date string
function todaysDate() {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

export default function AddEntry() {
  const [date, setDate] = useState(todaysDate());
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      await api.post('/entries', { date, text });
      setMessage({ type: 'success', text: 'Entry added' });
      setText('');
      // emit a simple event so EntryList can refresh (simple approach)
      window.dispatchEvent(new CustomEvent('entries:changed'));
    } catch (err) {
      console.error(err);
      setMessage({ type: 'danger', text: 'Failed to add entry' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h4>Add entry</h4>
      <form onSubmit={handleSubmit} className="mb-3">
        <div className="mb-2">
          <label className="form-label">Date</label>
          <input className="form-control" type="date" value={date} onChange={e => setDate(e.target.value)} />
        </div>
        <div className="mb-2">
          <label className="form-label">Text</label>
          <textarea className="form-control" rows={4} value={text} onChange={e => setText(e.target.value)} required />
        </div>
        <button className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : 'Save Entry'}</button>
      </form>
      {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}
    </div>
  );
}