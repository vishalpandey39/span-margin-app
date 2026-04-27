import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './DataPanel.css';

const RiskyClientsPanel = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRiskyClients();
  }, []);

  const fetchRiskyClients = async () => {
    try {
      const response = await axios.get('/api/dashboard/risky-clients?limit=10');
      setClients(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching risky clients:', error);
      setLoading(false);
    }
  };

  return (
    <div className="data-panel">
      <h2 className="panel-title">TOP RISKY CLIENTS</h2>
      <div className="panel-content">
        {loading ? (
          <div className="loading-text">Loading...</div>
        ) : clients.length === 0 ? (
          <div className="empty-text">No clients at risk</div>
        ) : (
          <div className="clients-list">
            {clients.map((client, index) => (
              <div key={client._id || index} className="client-item">
                <div className="client-info">
                  <span className="client-name">{client.clientName}</span>
                  <span className="client-id">{client.clientId}</span>
                </div>
                <div className="client-shortfall">
                  ₹{client.shortfall?.toLocaleString('en-IN') || 0}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RiskyClientsPanel;
