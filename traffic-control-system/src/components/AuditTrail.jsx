import React, { useState } from 'react';

function AuditTrail({ auditLog }) {
  const [filter, setFilter] = useState({
    trainId: '',
    eventType: '',
    status: '',
  });

  const filteredLogs = auditLog.filter(log => {
    return (
      (filter.trainId === '' || log.trainId.toLowerCase().includes(filter.trainId.toLowerCase())) &&
      (filter.eventType === '' || log.type === filter.eventType) &&
      (filter.status === '' || log.status === filter.status)
    );
  });

  return (
    <div className="audit-trail">
      <h2>Audit Trail & History</h2>

      <div className="filters">
        <input
          type="text"
          placeholder="Filter by Train ID"
          value={filter.trainId}
          onChange={e => setFilter({ ...filter, trainId: e.target.value })}
        />
        <select value={filter.eventType} onChange={e => setFilter({ ...filter, eventType: e.target.value })}>
          <option value="">All Event Types</option>
          <option value="LLM Recommendation">LLM Recommendation</option>
          <option value="Human Override">Human Override</option>
          <option value="Incident">Incident</option>
        </select>
        <select value={filter.eventType} onChange={e => setFilter({ ...filter, eventType: e.target.value })}>
          <option value="">Simulator</option>
          <option value="LLM Recommendation">OFF Manual Mode</option>
          <option value="Human Override">Rush Hour peak</option>
          <option value="Incident">Minor Whether Delay</option>
        </select>
        <select value={filter.status} onChange={e => setFilter({ ...filter, status: e.target.value })}>
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Accepted">Accepted</option>
          <option value="Executed">Executed</option>
          <option value="Error">Error</option>
        </select>
      </div>

      <ul className="log-list">
        {filteredLogs.map(log => (
          <li key={log.id} title={`Timestamp: ${log.timestamp}`}>
            <strong>{log.type}</strong> - Train: {log.trainId} - Status: {log.status}
            <br />
            <small>{new Date(log.timestamp).toLocaleString()}</small>
            <br />
            <em>{log.details}</em>
          </li>
        ))}
        {filteredLogs.length === 0 && <li>No matching log entries</li>}
      </ul>
    </div>
  );
}

export default AuditTrail;