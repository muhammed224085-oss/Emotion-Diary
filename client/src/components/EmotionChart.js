import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../api';

const EMOTION_SCORE = { angry: 0, sad: 1, neutral: 2, happy: 3 };

// Build a series over time (group by date, average emotion numeric value)
function buildSeries(entries) {
  const map = {};
  entries.forEach(e => {
    const d = e.date;
    const val = EMOTION_SCORE[e.emotion] ?? 2;
    if (!map[d]) map[d] = { date: d, total: 0, count: 0 };
    map[d].total += val;
    map[d].count += 1;
  });
  return Object.values(map).sort((a,b) => a.date.localeCompare(b.date)).map(item => ({
    date: item.date,
    avg: +(item.total / item.count).toFixed(2)
  }));
}

export default function EmotionChart() {
  const [data, setData] = useState([]);

  async function load() {
    try {
      const res = await api.get('/entries');
      setData(buildSeries(res.data));
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    load();
    const handler = () => load();
    window.addEventListener('entries:changed', handler);
    return () => window.removeEventListener('entries:changed', handler);
  }, []);

  return (
    <div>
      <h4>Emotion Chart</h4>
      <p className="small text-muted">Average emotion value over time (0 angry → 3 happy)</p>
      <div style={{ width: '100%', height: 360 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <XAxis dataKey="date" />
            <YAxis domain={[0,3]} ticks={[0,1,2,3]} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="avg" stroke="#8884d8" strokeWidth={3} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}