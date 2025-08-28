// Mock CRM Dashboard data
export const dashboardMetrics = {
  totalLeads: 1250,
  activeDeals: 136,
  closedDeals: 136,
  monthlyRevenue: 45000
};

export const conversionFunnelData = [
  { stage: 'Contact', value: 100, color: '#6f42c1' },
  { stage: 'Qualified Lead', value: 80, color: '#20c997' },
  { stage: 'Proposal Sent', value: 60, color: '#ffc107' },
  { stage: 'Negotiation', value: 40, color: '#6f42c1' },
  { stage: 'Closed Won', value: 25, color: '#28a745' },
  { stage: 'Closed Lost', value: 15, color: '#dc3545' }
];

export const salesReportsData = [
  { month: 'Jan', actual: 2000, target: 3000 },
  { month: 'Feb', actual: 1000, target: 4000 },
  { month: 'Mar', actual: 1500, target: 4500 },
  { month: 'Apr', actual: 3000, target: 6000 },
  { month: 'May', actual: 2000, target: 5000 },
  { month: 'Jun', actual: 2000, target: 4000 },
  { month: 'Jul', actual: 2500, target: 5000 },
  { month: 'Aug', actual: 3500, target: 6500 },
  { month: 'Sep', actual: 5000, target: 8000 },
  { month: 'Oct', actual: 3000, target: 5500 },
  { month: 'Nov', actual: 4000, target: 7000 },
  { month: 'Dec', actual: 3500, target: 6500 }
];

export const teamPerformanceData = [
  {
    id: 1,
    name: 'Ethan Harper',
    activeDeals: 25,
    closedDeals: 10,
    revenue: 12000,
    growth: '+3.4%',
    growthPositive: true
  },
  { 
    id: 2,
    name: 'Olivia Bennett',
    activeDeals: 30,
    closedDeals: 15,
    revenue: 15000,
    growth: '-0.1%',
    growthPositive: false
  },
  {
    id: 3,
    name: 'Liam Carter',
    activeDeals: 22,
    closedDeals: 12,
    revenue: 10000,
    growth: '+3.4%',
    growthPositive: true
  },
  {
    id: 4,
    name: 'Sophia Evans',
    activeDeals: 28,
    closedDeals: 14,
    revenue: 14000,
    growth: '-0.1%',
    growthPositive: false
  }
];

// Mock API simulation
export const fetchDashboardData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        metrics: dashboardMetrics,
        conversionFunnel: conversionFunnelData,
        salesReports: salesReportsData,
        teamPerformance: teamPerformanceData
      });
    }, 1000);
  });
}; 
