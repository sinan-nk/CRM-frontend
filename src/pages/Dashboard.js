import React, { useState, useEffect, useRef } from 'react';
import { fetchDashboardData } from '../data/mockData';
import axios from 'axios';
import LoadingSpinner from '../components/common/LoadingSpinner';
import MetricCard from '../components/dashboard/MetricCard';
import ConversionFunnel from '../components/dashboard/ConversionFunnel';
import SalesReports from '../components/dashboard/SalesReports';
import TeamPerformance from '../components/dashboard/TeamPerformance';
import { FaUserFriends } from 'react-icons/fa';
import {  BsBriefcaseFill, BsCashStack } from 'react-icons/bs';
import { toast } from "react-toastify";


const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const headingRef = useRef(null);

 useEffect(() => {
  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [leadsRes, dealsRes, funnelRes] = await Promise.all([
        axios.get('http://localhost:5000/api/leads'),
        axios.get('http://localhost:5000/api/deals'),
        axios.get('http://localhost:5000/api/dashboard/conversion-funnel')
      ]);

      const totalLeads = Array.isArray(leadsRes.data) ? leadsRes.data.length : 0;
      const deals = Array.isArray(dealsRes.data) ? dealsRes.data : [];
      const activeDeals = deals.filter(
        deal => deal.stage !== 'Closed Won' && deal.stage !== 'Closed Lost'
      ).length;
      const closedDeals = deals.filter(
        deal => deal.stage === 'Closed Won' || deal.stage === 'Closed Lost'
      ).length;

      const currentMonth = new Date().getMonth() + 1;
      const currentYear = new Date().getFullYear();
      const monthlyRevenue = deals
        .filter(deal => {
          if (deal.stage === 'Closed Won' && deal.closeDate) {
            const [year, month] = deal.closeDate.split('-');
            return (
              parseInt(year) === currentYear && parseInt(month) === currentMonth
            );
          }
          return false;
        })
        .reduce((sum, deal) => sum + (parseFloat(deal.amount) || 0), 0);

      // Calculate team performance from deals
      const owners = [...new Set(deals.map(deal => deal.owner).filter(Boolean))];
      const teamPerformance = owners.map(owner => {
        const ownerDeals = deals.filter(deal => deal.owner === owner);
        const activeDeals = ownerDeals.filter(deal => deal.stage !== 'Closed Won' && deal.stage !== 'Closed Lost').length;
        const closedDeals = ownerDeals.filter(deal => deal.stage === 'Closed Won' || deal.stage === 'Closed Lost').length;
        const revenue = ownerDeals
          .filter(deal => deal.stage === 'Closed Won')
          .reduce((sum, deal) => sum + (parseFloat(deal.amount) || 0), 0);
        return {
          id: owner,
          name: owner,
          activeDeals,
          closedDeals,
          revenue,
          growth: '', // You can add growth calculation if needed
          growthPositive: true // Placeholder
        };
      });

      const data = await fetchDashboardData(); // or replace with real backend calls

      setDashboardData({
        ...data,
        metrics: {
          ...data.metrics,
          totalLeads,
          activeDeals,
          closedDeals,
          monthlyRevenue
        },
        conversionFunnel: funnelRes.data,
        teamPerformance,
         
      });
    } catch (err) {
      console.error(err);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  loadDashboardData();
}, []);


  useEffect(() => {
    // Set focus on heading when component mounts/route changes
    if (headingRef.current) {
      headingRef.current.focus();
    }
  }, [dashboardData]);

  if (loading) {
    return <LoadingSpinner message="Loading dashboard..." />;
  }

if (error) {
  return (
    <div className="alert alert-danger" role="alert">
      {error}
    </div>
  );
}


  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (number) => {
    return new Intl.NumberFormat('en-US').format(number);
  };

  return (
    <div className="dashboard">
      <h1 ref={headingRef} tabIndex="-1" className="visually-hidden">
        Dashboard
      </h1>

      {/* Metrics Cards */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-md-3">
          <MetricCard
            title="Total Leads"
            value={formatNumber(dashboardData.metrics.totalLeads)}
            icon={<FaUserFriends style={{ color: '#5a48dc' }} />}
            iconBg="linear-gradient(to bottom,rgb(162, 155, 214) 0%, rgba(90, 72, 220, 0) 100%)"
          />
        </div>
        <div className="col-12 col-md-3">
          <MetricCard
            title="Active Deals"
            value={formatNumber(dashboardData.metrics.activeDeals)}
            icon={<BsBriefcaseFill style={{ color: '#20c997' }} />}
            iconBg="linear-gradient(to bottom,rgb(139, 209, 188) 0%, rgba(32, 201, 151, 0) 100%)"
          />
        </div>
        <div className="col-12 col-md-3">
          <MetricCard
            title="Closed Deals"
            value={formatNumber(dashboardData.metrics.closedDeals)}
            icon={<BsBriefcaseFill style={{ color: '#fd7e14' }} />}
            iconBg="linear-gradient(to bottom,rgb(250, 168, 101) 0%, rgba(253, 126, 20, 0) 100%)"
          />
        </div>
        <div className="col-12 col-md-3">
          <MetricCard
            title="Monthly Revenue"
            value={formatCurrency(dashboardData.metrics.monthlyRevenue)}
            icon={<BsCashStack style={{ color: '#ffc107' }} />}
            iconBg="linear-gradient(to bottom,rgb(245, 215, 126) 0%, rgba(255, 193, 7, 0) 100%)"
          />
        </div>
      </div>

      {/* Conversion Funnel & Sales Reports */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-md-3">
          <ConversionFunnel data={dashboardData.conversionFunnel} />
        </div>
        <div className="col-12 col-md-9">
          <SalesReports data={dashboardData.salesReports} />
        </div>
      </div>

      {/* Team Performance */}
      <TeamPerformance data={dashboardData.teamPerformance} />
    </div>
  );
};

export default Dashboard; 