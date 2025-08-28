import React from 'react';

const MetricCard = ({ title, value, icon, iconColor, iconBg }) => {
  return (
    <div className="card shadow-sm rounded p-3 mb-3 h-100 border-0" style={{ minHeight: 150 }}>
      <div className="d-flex align-items-center justify-content-between mb-2">
        <p className="mb-0 text-secondary fw-semibold ">{title}</p>
        <div 
          className="d-flex align-items-center justify-content-center rounded-circle"
          style={{ background: iconBg || iconColor, width: 50, height: 50 }}
        >
          <span className="fs-4">{icon}</span>
        </div>
      </div>
      <h2 className="mb-0  text-dark" style={{fontSize: '3rem'}}>{value}</h2>
    </div>
  );
};

export default MetricCard; 