import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './RiskReport.css';

const RiskReport = () => {
  const [stats, setStats] = useState(null);
  const [distribution, setDistribution] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReportData();
  }, []);

  const fetchReportData = async () => {
    try {
      const [statsRes, distRes] = await Promise.all([
        axios.get('/api/dashboard/stats'),
        axios.get('/api/dashboard/shortfall-distribution')
      ]);
      setStats(statsRes.data);
      setDistribution(distRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching report data:', error);
      setLoading(false);
    }
  };

  const chartData = distribution ? [
    { range: '0-10K', count: distribution.distribution['0-10000'] || 0 },
    { range: '10K-50K', count: distribution.distribution['10000-50000'] || 0 },
    { range: '50K-100K', count: distribution.distribution['50000-100000'] || 0 },
    { range: '100K-500K', count: distribution.distribution['100000-500000'] || 0 },
    { range: '500K+', count: distribution.distribution['500000+'] || 0 }
  ] : [];

  if (loading) {
    return (
      <div className="risk-report-page">
        <div className="loading-container">Loading report data...</div>
      </div>
    );
  }

  return (
    <div className="risk-report-page">
      <div className="page-header">
        <h1 className="page-title">Risk Report</h1>
        <p className="page-subtitle">Comprehensive risk analysis and metrics</p>
      </div>

      {stats && (
        <div className="report-summary">
          <div className="summary-card">
            <h3>Risk Overview</h3>
            <div className="summary-grid">
              <div className="summary-item">
                <span className="summary-label">Total Clients</span>
                <span className="summary-value">{stats.totalClients}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Clients at Risk</span>
                <span className="summary-value risk">{stats.clientsAtRisk}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Risk Percentage</span>
                <span className="summary-value">
                  {stats.totalClients > 0 
                    ? ((stats.clientsAtRisk / stats.totalClients) * 100).toFixed(2)
                    : 0}%
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Total Shortfall</span>
                <span className="summary-value">₹{stats.totalShortfall.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {distribution && chartData.some(d => d.count > 0) && (
        <div className="report-charts">
          <div className="chart-card">
            <h3>Shortfall Distribution</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#3498db" name="Number of Clients" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default RiskReport;
