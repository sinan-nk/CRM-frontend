import React from 'react';

const ConversionFunnel = ({ data }) => {
  const maxValue = Math.max(...data.map(item => item.value));

  return (
    <div className="card border-0 rounded p-3 mb-3 h-100" style={{ minHeight: 180 }}>
      <h5 className="fw-bold mb-4">Contact to Deal Conversion</h5>
      <div>
        {data.map((stage, index) => (
          <div key={index} className="mb-4">
            <div className="fw-semibold text-dark flex-shrink-0 me-3" style={{ minWidth: 120 }}>{stage.stage}</div>
            <div className="flex-grow-1">
              <div className="progress bg-light" style={{ height: 6, borderRadius: 6 }}>
                <div
                  className="progress-bar"
                  role="progressbar"
                  style={{
                    width: `${(stage.value / maxValue) * 100}%`,
                    backgroundColor: stage.color,
                    borderRadius: 6
                  }}
                  aria-valuenow={stage.value}
                  aria-valuemin={0}
                  aria-valuemax={maxValue}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConversionFunnel; 