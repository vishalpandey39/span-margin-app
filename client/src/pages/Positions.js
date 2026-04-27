import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Positions.css';

const Positions = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const response = await axios.get('/api/dashboard/clients');
      setClients(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching clients:', error);
      setLoading(false);
    }
  };

  return (
    <div className="positions-page">
      <div className="page-header">
        <h1 className="page-title">Positions</h1>
        <p className="page-subtitle">View all client positions and margins</p>
      </div>

      {loading ? (
        <div className="loading-container">Loading...</div>
      ) : (
        <div className="positions-table-container">
          <table className="positions-table">
            <thead>
              <tr>
                <th>Client ID</th>
                <th>Client Name</th>
                <th>Total Margin</th>
                <th>Available Margin</th>
                <th>Shortfall</th>
                <th>Status</th>
                <th>Positions</th>
              </tr>
            </thead>
            <tbody>
              {clients.length === 0 ? (
                <tr>
                  <td colSpan="7" className="empty-row">No clients found</td>
                </tr>
              ) : (
                clients.map((client) => (
                  <tr key={client._id}>
                    <td>{client.clientId}</td>
                    <td>{client.clientName}</td>
                    <td>₹{client.totalMargin?.toLocaleString('en-IN') || 0}</td>
                    <td>₹{client.availableMargin?.toLocaleString('en-IN') || 0}</td>
                    <td className={client.shortfall > 0 ? 'risk' : ''}>
                      ₹{client.shortfall?.toLocaleString('en-IN') || 0}
                    </td>
                    <td>
                      <span className={`status-badge ${client.isAtRisk ? 'at-risk' : 'safe'}`}>
                        {client.isAtRisk ? 'At Risk' : 'Safe'}
                      </span>
                    </td>
                    <td>{client.positions?.length || 0}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Positions;
