import React, { useState, useEffect, useRef } from 'react';
import { BarChart, Bar, XAxis, YAxis,  Tooltip, ResponsiveContainer } from 'recharts';

const SalesReports = ({ data }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('Monthly');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  
  const periodOptions = ['Monthly', 'Weekly', 'Quarterly', 'Yearly'];
  // const maxValue = Math.max(...data.map(item => item.value));

  // // Calculate Y-axis labels based on max value
  // const getYAxisLabels = () => {
  //   const labels = [];
  //   const step = Math.ceil(maxValue / 5);
  //   for (let i = 5; i >= 0; i--) {
  //     labels.push(step * i);
  //   }
  //   return labels;
  // };

  // const yAxisLabels = getYAxisLabels();

  // const formatCurrency = (amount) => {
  //   return `$${amount.toLocaleString()}`;
  // };

  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
    setIsDropdownOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="card border-0 rounded-3 p-4">
      <div className="d-flex justify-content-between align-items-start mb-4">
        <h5 className="fw-bold mb-0">Sales Reports</h5>
        {/* Dropdown Button */}
        <div className="position-relative" ref={dropdownRef}>
          <button
            className="btn btn-light border rounded-2 px-3 py-2 d-flex align-items-center gap-2 fw-semibold"
            style={{ fontSize: '1rem', boxShadow: 'none' }}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            {selectedPeriod}
            <span style={{
              transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease',
              fontSize: '0.9em',
              color: '#888'
            }}>
              ▼
            </span>
          </button>
          {isDropdownOpen && (
            <div 
              className="bg-white border rounded-3 shadow-sm position-absolute mt-2 end-0"
              style={{ zIndex: 1000, minWidth: '140px' }}
            >
              {periodOptions.map((period) => (
                <button
                  key={period}
                  onClick={() => handlePeriodChange(period)}
                  className={`dropdown-item w-100 text-start px-3 py-2 ${selectedPeriod === period ? 'fw-bold text-primary' : ''}`}
                  style={{ background: selectedPeriod === period ? '#f8f9fa' : 'transparent', border: 'none', fontSize: '1rem' }}
                >
                  {period}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      {/* Chart Container with Proper Axis Alignment */}
      <div style={{ width: '100%', height: 310 }}>
        <ResponsiveContainer width="100%" height= {290}>
          <BarChart data={data} barCategoryGap="30%">
            <XAxis 
              dataKey="month" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: "#6c757d", fontSize: 14, fontWeight: 500 }} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: "#6c757d", fontSize: 14, fontWeight: 500 }} 
              tickFormatter={v => `$${v.toLocaleString()}`}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(160, 140, 209, 0.1)' }}
              contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
              labelStyle={{ color: '#6c757d', fontWeight: 500 }}
            />
            <Bar 
              dataKey="actual" 
              stackId="a"
              fill="url(#actualGradient)" 
              radius={[5, 5 , 0, 0]} 
              barSize={32}
            />
            <Bar 
              dataKey="target" 
              stackId="a"
              fill="url(#dotsPattern)" 
              radius={[5, 5, 0, 0]} 
              barSize={32}
            />
            <defs>
              <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                
                <stop offset="0%" stopColor="#a18cd1" stopOpacity={0.5}/>
                <stop offset="100%" stopColor="#9f8ae5" stopOpacity={1}/>
              </linearGradient>
              <pattern id="dotsPattern" patternUnits="userSpaceOnUse" width="2.5" height="2.5">
                <circle cx="1.25" cy="1.25" r="0.7" fill="#a18cd1" opacity="0.7" />
              </pattern>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesReports; 