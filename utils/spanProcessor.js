const fs = require('fs');
const csv = require('csv-parser');
const XLSX = require('xlsx');
const path = require('path');
const Client = require('../models/Client');
const { processXMLSpanFile } = require('./xmlSpanProcessor');
const { processCSVPositions } = require('./csvPositionProcessor');

async function processSpanFile(filePath, originalName) {
  return new Promise(async (resolve, reject) => {
    try {
      const ext = path.extname(originalName).toLowerCase();
      let data = [];

      if (ext === '.spn' || ext === '.xml') {
        // Process XML SPAN file
        const results = await processXMLSpanFile(filePath);
        resolve(results);
        return;
      } else if (ext === '.csv' || ext === '.txt') {
        // Process CSV/TXT file
        data = await processCSV(filePath);
      } else if (ext === '.xlsx' || ext === '.xls') {
        // Process Excel file
        data = await processExcel(filePath);
      } else {
        throw new Error('Unsupported file format');
      }

      // Process and calculate metrics
      const results = await calculateMetrics(data);

      resolve(results);
    } catch (error) {
      reject(error);
    }
  });
}

function processCSV(filePath) {
  return new Promise((resolve, reject) => {
    const results = [];
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        results.push(row);
      })
      .on('end', () => {
        resolve(results);
      })
      .on('error', (error) => {
        reject(error);
      });
  });
}

function processExcel(filePath) {
  try {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);
    return Promise.resolve(data);
  } catch (error) {
    return Promise.reject(error);
  }
}

async function calculateMetrics(data) {
  try {
    // Clear existing clients (optional - you might want to keep them)
    // await Client.deleteMany({});

    let totalClients = 0;
    let clientsAtRisk = 0;
    let totalShortfall = 0;
    let totalPositions = 0;

    // Process each row in the SPAN file
    for (const row of data) {
      // Map common column names (adjust based on your SPAN file format)
      const clientId = row['Client ID'] || row['ClientID'] || row['client_id'] || row['ClientId'] || row['CLIENT_ID'] || '';
      const clientName = row['Client Name'] || row['ClientName'] || row['client_name'] || row['CLIENT_NAME'] || clientId;
      
      // Try to extract margin and shortfall values
      const totalMargin = parseFloat(row['Total Margin'] || row['TotalMargin'] || row['total_margin'] || row['MARGIN'] || row['Margin'] || 0);
      const availableMargin = parseFloat(row['Available Margin'] || row['AvailableMargin'] || row['available_margin'] || row['AVAILABLE'] || row['Available'] || 0);
      const shortfall = parseFloat(row['Shortfall'] || row['SHORTFALL'] || row['shortfall'] || (totalMargin - availableMargin) || 0);
      
      // Extract positions if available
      const positions = [];
      if (row['Positions'] || row['positions']) {
        try {
          const posData = typeof row['Positions'] === 'string' ? JSON.parse(row['Positions']) : row['Positions'];
          if (Array.isArray(posData)) {
            positions.push(...posData);
          }
        } catch (e) {
          // Ignore parsing errors
        }
      }

      if (clientId) {
        totalClients++;
        totalPositions += positions.length || 1; // At least 1 position per client

        const isAtRisk = shortfall > 0 || availableMargin < 0;

        if (isAtRisk) {
          clientsAtRisk++;
          totalShortfall += shortfall;
        }

        // Update or create client record
        await Client.findOneAndUpdate(
          { clientId: clientId },
          {
            clientId,
            clientName,
            totalMargin,
            availableMargin,
            shortfall,
            isAtRisk,
            positions: positions.length > 0 ? positions : [{
              symbol: 'N/A',
              quantity: 0,
              price: 0,
              value: totalMargin
            }],
            lastUpdated: new Date()
          },
          { upsert: true, new: true }
        );
      }
    }

    return {
      totalClients,
      clientsAtRisk,
      totalShortfall,
      totalPositions
    };
  } catch (error) {
    throw new Error(`Error calculating metrics: ${error.message}`);
  }
}

module.exports = { processSpanFile };
