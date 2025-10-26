import React from 'react';
import EntryList from './components/EntryList';
import AddEntry from './components/AddEntry';
import EmotionChart from './components/EmotionChart';

function App() {
  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Emotion Diary</h1>
      </div>

      <div className="row">
        <div className="col-lg-6">
          <AddEntry />
          <hr />
          <EntryList />
        </div>
        <div className="col-lg-6">
          <EmotionChart />
        </div>
      </div>
    </div>
  );
}

export default App;