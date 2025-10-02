
import React from 'react';

export default function SidePanel({ item, onClose }) {
  if (!item) return null;

  return (
    <aside
      className="side-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sidepanel-title"
      tabIndex={-1}
    >
      <header className="side-panel-header">
        <h2 id="sidepanel-title" className="text-xl font-bold mb-2">
          Details for {item.id || item.section}
        </h2>
        <button
          onClick={onClose}
          aria-label="Close details panel"
          className="close-btn"
        >
          ×
        </button>
      </header>
      <section className="side-panel-content">
        <pre>{JSON.stringify(item, null, 2)}</pre>
      </section>
    </aside>
  );
}