import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './DataPanel.css';

const ShortfallDistributionPanel = () => {
  const [distribution, setDistribution] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDistribution();
  }, []);

  const fetchDistribution = async () => {
    try {
      const response = await axios.get('/api/dashboard/shortfall-distribution');
      setDistribution(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching distribution:', error);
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

  return (
    <div className="data-panel">
      <h2 className="panel-title">SHORTFALL DISTRIBUTION</h2>
      <div className="panel-content">
        {loading ? (
          <div className="loading-text">Loading...</div>
        ) : !distribution || chartData.every(d => d.count === 0) ? (
          <div className="empty-text">No data available</div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3498db" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default ShortfallDistributionPanel;
