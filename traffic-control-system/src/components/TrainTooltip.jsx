
import React from 'react';

export default function TrainTooltip({ train, position }) {
  if (!train) return null;

  const style = {
    position: 'absolute',
    top: position?.y || 0,
    left: position?.x || 0,
    transform: 'translate(10px, 10px)',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '0.5rem',
    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)',
    padding: '0.75rem 1rem',
    fontSize: '0.875rem',
    color: '#111827', 
    zIndex: 1000,
    pointerEvents: 'none',
    width: '220px',
  };

  return (
    <div style={style} role="tooltip" aria-live="polite" aria-atomic="true">
      <div className="font-semibold mb-1">{train.id} ({train.type})</div>
      <div><strong>Speed:</strong> {train.speed} km/h</div>
      <div><strong>Delay:</strong> {train.delay} min</div>
      <div><strong>Cargo:</strong> {train.cargo || 'N/A'}</div>
      <div><strong>Section:</strong> {train.section}</div>
      <div><strong>Status:</strong> <span style={{color: train.status === 'on-time' ? 'green' : train.status === 'minor-delay' ? 'orange' : 'red'}}>{train.status}</span></div>
    </div>
  );
}