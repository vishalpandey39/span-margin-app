import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MetricCard from '../components/MetricCard';
import RiskyClientsPanel from '../components/RiskyClientsPanel';
import ShortfallDistributionPanel from '../components/ShortfallDistributionPanel';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalClients: 0,
    clientsAtRisk: 0,
    totalShortfall: 0,
    totalPositions: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
    // Refresh every 30 seconds
    const interval = setInterval(fetchDashboardStats, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await axios.get('/api/dashboard/stats');
      setStats(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">RISK DASHBOARD</h1>
        <p className="dashboard-subtitle">Real-time margin and risk monitoring</p>
      </div>

      <div className="metrics-grid">
        <MetricCard
          title="TOTAL CLIENTS"
          value={stats.totalClients}
          icon="👥"
          color="#2c3e50"
        />
        <MetricCard
          title="CLIENTS AT RISK"
          value={stats.clientsAtRisk}
          icon="⚠️"
          color="#e74c3c"
        />
        <MetricCard
          title="TOTAL SHORTFALL"
          value={`₹${stats.totalShortfall.toLocaleString('en-IN')}`}
          icon="₹"
          color="#2c3e50"
          isCurrency={true}
        />
        <MetricCard
          title="TOTAL POSITIONS"
          value={stats.totalPositions}
          icon="📈"
          color="#27ae60"
        />
      </div>

      <div className="panels-grid">
        <RiskyClientsPanel />
        <ShortfallDistributionPanel />
      </div>
    </div>
  );
};

export default Dashboard;
