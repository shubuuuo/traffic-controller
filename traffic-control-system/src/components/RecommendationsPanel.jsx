import React, { useState } from 'react';

function RecommendationsPanel({ recommendation, onAccept, onOverride }) {
  const [manualAction, setManualAction] = useState('');

  if (!recommendation) {
    return (
      <div className="recommendations-panel">
        <h2>Recommendations</h2>
        <p>No new recommendations</p>
      </div>
    );
  }

  return (
    <div className="recommendations-panel">
      <h2>
        New Recommendation Alert
        <span className="alert-icon" title="New Recommendation">⚠️</span>
      </h2>
      <h3>{recommendation.action}</h3>
      <p>{recommendation.explanation}</p>

      <div className="action-buttons">
        <button className="accept-btn" onClick={onAccept}>Accept</button>
        <button
          className="override-btn"
          onClick={() => {
            if (manualAction.trim()) {
              onOverride(manualAction.trim());
              setManualAction('');
            } else {
              alert('Please enter an override action');
            }
          }}
        >
          Override
        </button>
      </div>

      <input
        type="text"
        placeholder="Enter manual action to override"
        value={manualAction}
        onChange={e => setManualAction(e.target.value)}
      />
    </div>
  );
}

export default RecommendationsPanel;