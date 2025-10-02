<div className="performance-dashboard">
  <div className="card">
    <div className="card__content">
      <div className="title">Overall Punctuality Rate</div>
      <div className="value">{metrics.punctualityRate.toFixed(1)}%</div>
    </div>
  </div>
  <div className="card">
    <div className="card__content">
      <div className="title">Average Delay</div>
      <div className="value">{metrics.averageDelay.toFixed(1)} min</div>
    </div>
  </div>
  <div className="card">
    <div className="card__content">
      <div className="title">Section Throughput</div>
      <div className="value">{metrics.sectionThroughput} trains/hr</div>
    </div>
  </div>
  <div className="card">
    <div className="card__content">
      <div className="title">Network Utilization</div>
      <div className="value">{metrics.networkUtilization}%</div>
    </div>
  </div>
</div>