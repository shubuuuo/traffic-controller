import React, { useState, useEffect } from 'react';

function PerformanceDashboard() {
  const [metrics, setMetrics] = useState({
    punctualityRate: 98.5,
    averageDelay: 3.2,
    sectionThroughput: 10,
    networkUtilization: 75,
  });

  // TODO: Update metrics in real-time via WebSocket or API

  return (
    <div className="performance-dashboard">
      <div className="card">
        <div className="card-info">
          <div className="title">Overall Punctuality Rate</div>
          <div className="value">{metrics.punctualityRate.toFixed(1)}%</div>
        </div>
      </div>
      <div className="card">
        <div className="card-info">
          <div className="title">Average Delay</div>
          <div className="value">{metrics.averageDelay.toFixed(1)} min</div>
        </div>
      </div>
      <div className="card">
        <div className="card-info">
          <div className="title">Section Throughput</div>
          <div className="value">{metrics.sectionThroughput} trains/hr</div>
        </div>
      </div>
      <div className="card">
        <div className="card-info">
          <div className="title">Network Utilization</div>
          <div className="value">{metrics.networkUtilization}%</div>
        </div>
      </div>
    </div>
  );
}

export default PerformanceDashboard;