const express = require('express');
const router = express.Router();
const Client = require('../models/Client');

// Get dashboard statistics
router.get('/stats', async (req, res) => {
  try {
    const totalClients = await Client.countDocuments();
    const clientsAtRisk = await Client.countDocuments({ isAtRisk: true });
    
    const clients = await Client.find();
    const totalShortfall = clients.reduce((sum, client) => sum + (client.shortfall || 0), 0);
    const totalPositions = clients.reduce((sum, client) => sum + (client.positions?.length || 0), 0);

    res.json({
      totalClients,
      clientsAtRisk,
      totalShortfall,
      totalPositions
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }

});

// Get top risky clients
router.get('/risky-clients', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const riskyClients = await Client.find({ isAtRisk: true })
      .sort({ shortfall: -1 })
      .limit(limit)
      .select('clientId clientName shortfall totalMargin availableMargin');
    
    res.json(riskyClients);
  } catch (error) {

    res.status(500).json({ error: error.message });

  }

});

// Get shortfall distribution
router.get('/shortfall-distribution', async (req, res) => {
  try {
    const clients = await Client.find({ shortfall: { $gt: 0 } })
      .select('clientId clientName shortfall')
      .sort({ shortfall: -1});
    
    // Group by ranges
    const distribution = {
      '0-10000': 0,
      '10000-50000':0,
      '50000-100000': 0,
      '100000-500000': 0,
      '500000+': 0
    };

    clients.forEach(client => {
      const shortfall = client.shortfall || 0;
      if (shortfall < 10000) distribution['0-10000']++;
      else if (shortfall < 50000) distribution['10000-50000']++;
      else if (shortfall < 100000) distribution['50000-100000']++;
      else if (shortfall < 500000) distribution['100000-500000']++;
      else distribution['500000+']++;
    });
    
    res.json({
      distribution,
      clients: clients.slice(0,20) // Top 20 clients
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
  });

// Get all clients
router.get('/clients', async (req, res) => {
  try {
    const clients = await Client.find().sort({ clientName: 1 });
    res.json(clients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }

});


module.exports = router;
