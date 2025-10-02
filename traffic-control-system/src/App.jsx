import React, { useState, useEffect } from 'react';
import NetworkVisualizer from './components/NetworkVisualizertwo';
import RecommendationsPanel from './components/RecommendationsPanel';
import PerformanceDashboard from './components/PerformanceDashboardtwo';
import AuditTrail from './components/AuditTrail';
import './styles2.css';

function App() {
  // Example state hooks
  const [trains, setTrains] = useState([]); // train data for visualizer
  const [recommendation, setRecommendation] = useState(null); // current LLM recommendation
  const [auditLog, setAuditLog] = useState([]); // audit trail entries
  const [selectedItem, setSelectedItem] = useState(null); // clicked train or track section for side panel

  // Example: Simulate receiving data via WebSocket or API
  useEffect(() => {
    // TODO: Replace with real WebSocket or API calls
    const exampleTrains = [
      { id: 'T123', status: 'on-time', speed: 80, delay: 0, section: 'SECTION_1', type: 'Passenger', cargo: null },
      { id: 'T456', status: 'minor-delay', speed: 60, delay: 5, section: 'SECTION_4', type: 'Freight', cargo: 'Coal' },
    ];
    setTrains(exampleTrains);

    const exampleRecommendation = {
      id: 'rec1',
      action: 'HOLD Train T456 at SECTION_4',
      explanation: 'To allow the higher-priority passenger Train T123 to pass, minimizing overall corridor delay.',
      timestamp: new Date().toISOString(),
    };
    setRecommendation(exampleRecommendation);

    const exampleAuditLog = [
      { id: 'log1', type: 'LLM Recommendation', trainId: 'T456', timestamp: '2024-06-01T12:00:00Z', status: 'Pending', details: 'Hold Train T456 at SECTION_4' },
      { id: 'log2', type: 'Human Override', trainId: 'T456', timestamp: '2024-06-01T12:05:00Z', status: 'Executed', details: 'Override: Proceed Train T456' },
    ];
    setAuditLog(exampleAuditLog);
  }, []);

  // Handlers for Accept and Override actions
  const handleAccept = () => {
    if (!recommendation) return;
    // TODO: Send action to external system
    setAuditLog(prev => [
      ...prev,
      {
        id: `log${prev.length + 1}`,
        type: 'LLM Recommendation',
        trainId: recommendation.action.match(/Train (\w+)/)?.[1] || '',
        timestamp: new Date().toISOString(),
        status: 'Accepted',
        details: recommendation.action,
      },
    ]);
    setRecommendation(null);
  };

  const handleOverride = (manualAction) => {
    // Log override and clear recommendation
    setAuditLog(prev => [
      ...prev,
      {
        id: `log${prev.length + 1}`,
        type: 'Human Override',
        trainId: manualAction.match(/Train (\w+)/)?.[1] || '',
        timestamp: new Date().toISOString(),
        status: 'Executed',
        details: manualAction,
      },
    ]);
    setRecommendation(null);
  };

  return (
    <div className="dashboard-container">
      <PerformanceDashboard />
      <div className="main-content">
        <AuditTrail auditLog={auditLog} />
        <NetworkVisualizer
          trains={trains}
          onSelectItem={setSelectedItem}
        />
        <RecommendationsPanel
          recommendation={recommendation}
          onAccept={handleAccept}
          onOverride={handleOverride}
        />
      </div>
      {/* Side panel for detailed info */}
      {selectedItem && (
        <div className="side-panel">
          <h3>Details for {selectedItem.id || selectedItem.section}</h3>
          <pre>{JSON.stringify(selectedItem, null, 2)}</pre>
          <button onClick={() => setSelectedItem(null)}>Close</button>
        </div>
      )}
    </div>
  );
}

export default App;