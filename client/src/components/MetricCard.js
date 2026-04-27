import React from 'react';
import './MetricCard.css';

const MetricCard = ({ title, value, icon, color }) => {
  return (
    <div className="metric-card">
      <div className="metric-header">
        <span className="metric-title">{title}</span>
        <span className="metric-icon" style={{ color }}>{icon}</span>
      </div>
      <div className="metric-value" style={{ color }}>
        {value}
      </div>
    </div>
  );
};

export default MetricCard;
