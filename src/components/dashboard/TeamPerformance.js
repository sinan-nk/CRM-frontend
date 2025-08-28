import React from 'react';

const TeamPerformance = ({ data }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleExportCSV = () => {
    // Simple CSV export functionality
    const headers = ['Employee', 'Active Deals', 'Closed Deals', 'Revenue', 'Growth'];
    const csvContent = [
      headers.join(','),
      ...data.map(employee => [
        employee.name,
        employee.activeDeals,
        employee.closedDeals,
        employee.revenue,
        employee.growth
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'team-performance.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="card border-0 rounded-3 p-4 mb-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold mb-0">Team Performance Tracking</h3>
        <button className="btn btn-outline-primary rounded px-4 fw-semibold" style={{borderWidth: 2}} onClick={handleExportCSV}>
          Export CSV
        </button>
      </div>
      <div className="table-responsive">
        <table className="table table-borderless " style={{ borderCollapse: 'separate', borderSpacing: '0 0.5rem' }}>
          <thead>
            <tr>
              <th className="bg-light rounded-start">Employee</th>
              <th className="bg-light text-end">Active Deals</th>
              <th className="bg-light text-end">Closed Deals</th>
              <th className="bg-light text-end rounded-end">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {data.map((employee) => (
              <tr key={employee.id} style={{verticalAlign: 'middle'}}>
                <td className="px-3 bg-white border-top border-bottom border-start rounded-start">{employee.name}</td>
                <td className="py-2 bg-white border-top border-bottom text-end ">{employee.activeDeals}</td>
                <td className="py-2 bg-white border-top border-bottom text-end">{employee.closedDeals}</td>
                <td className="py-2 bg-white border-top border-bottom border-end rounded-end text-end">
                  <span className="fw-semibold me-3">{formatCurrency(employee.revenue)}</span>
                  <span className={`badge p-1 mx-2 rounded-1 fw-semibold ${employee.growthPositive ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`} style={{fontSize: '0.95em'}}>
                    {employee.growth}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeamPerformance; 