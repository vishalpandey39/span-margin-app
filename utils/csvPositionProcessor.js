const fs = require('fs');
const csv = require('csv-parser');
const Client = require('../models/Client');

/**
 * Process CSV position file
 * Extracts client positions and calculates margins/shortfalls
 */
async function processCSVPositions(filePath) {
  return new Promise((resolve, reject) => {
    const clientsMap = new Map();
    let totalPositions = 0;

    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        try {
          // Extract client information
          const clientId = row['ClntId'] || row['ClntID'] || row['ClientId'] || '';
          const symbol = row['TckrSymb'] || row['Symbol'] || '';
          
          if (!clientId) return;

          // Extract position quantities
          const longQty = parseFloat(row['OpngLngQty'] || row['OpnBuyTradgQty'] || row['PstExrcAssgndLngQty'] || 0);
          const shortQty = parseFloat(row['OpngShrtQty'] || row['OpnSellTradgQty'] || row['PstExrcAssgndShrtQty'] || 0);
          
          // Extract position values
          const longVal = parseFloat(row['OpngLngVal'] || row['OpnBuyTradgVal'] || row['PstExrcAssgndLngVal'] || 0);
          const shortVal = parseFloat(row['OpngShrtVal'] || row['OpnSellTradgVal'] || row['PstExrcAssgndShrtVal'] || 0);
          
          // Extract margin/shortfall data
          const premiumAmt = parseFloat(row['PrmAmt'] || 0);
          const markToMarket = parseFloat(row['DalyMrkToMktSettlmVal'] || row['FutrsFnlSttlmVal'] || 0);
          const settlementPrice = parseFloat(row['SttlmPric'] || row['RefRate'] || 0);
          
          // Calculate net position
          const netQty = longQty - shortQty;
          const netValue = longVal - shortVal;
          
          // Initialize client if not exists
          if (!clientsMap.has(clientId)) {
            clientsMap.set(clientId, {
              clientId: clientId,
              clientName: `Client ${clientId}`,
              positions: [],
              totalLongQty: 0,
              totalShortQty: 0,
              totalLongVal: 0,
              totalShortVal: 0,
              totalPremium: 0,
              totalMarkToMarket: 0
            });
          }

          const client = clientsMap.get(clientId);
          
          // Add position
          if (longQty !== 0 || shortQty !== 0) {
            client.positions.push({
              symbol: symbol,
              longQty: longQty,
              shortQty: shortQty,
              netQty: netQty,
              longVal: longVal,
              shortVal: shortVal,
              netValue: netValue,
              premiumAmt: premiumAmt,
              markToMarket: markToMarket,
              settlementPrice: settlementPrice,
              expiryDate: row['XpryDt'] || row['FininstrmActlXpryDt'] || ''
            });
            
            totalPositions++;
          }

          // Aggregate values
          client.totalLongQty += longQty;
          client.totalShortQty += shortQty;
          client.totalLongVal += longVal;
          client.totalShortVal += shortVal;
          client.totalPremium += premiumAmt;
          client.totalMarkToMarket += markToMarket;
        } catch (error) {
          console.error('Error processing row:', error);
        }
      })
      .on('end', async () => {
        try {
          let totalClients = 0;
          let clientsAtRisk = 0;
          let totalShortfall = 0;

          // Process each client and calculate risk metrics
          for (const [clientId, clientData] of clientsMap) {
            // Calculate total margin requirement
            // Total margin = absolute sum of long and short positions
            const totalMargin = Math.abs(clientData.totalLongVal) + Math.abs(clientData.totalShortVal);
            
            // Calculate available margin
            // Premium amount represents the margin available/required
            // Positive premium = available margin, Negative = shortfall
            const availableMargin = clientData.totalPremium >= 0 ? clientData.totalPremium : 0;
            
            // Shortfall calculation
            // Shortfall occurs when premium is negative or mark-to-market is negative
            const shortfall = Math.max(0, -clientData.totalPremium) + Math.max(0, -clientData.totalMarkToMarket);
            
            // Client is at risk if shortfall > 0 or available margin < 0
            const isAtRisk = shortfall > 0 || availableMargin < 0;

            totalClients++;
            if (isAtRisk) {
              clientsAtRisk++;
              totalShortfall += shortfall;
            }

            // Save client to database
            await Client.findOneAndUpdate(
              { clientId: clientId },
              {
                clientId: clientId,
                clientName: clientData.clientName,
                totalMargin: totalMargin,
                availableMargin: availableMargin,
                shortfall: shortfall,
                isAtRisk: isAtRisk,
                positions: clientData.positions.map(pos => ({
                  symbol: pos.symbol,
                  quantity: pos.netQty,
                  price: pos.settlementPrice,
                  value: pos.netValue
                })),
                lastUpdated: new Date()
              },
              { upsert: true, new: true }
            );
          }

          resolve({
            totalClients,
            clientsAtRisk,
            totalShortfall,
            totalPositions
          });
        } catch (error) {
          reject(new Error(`Error processing CSV positions: ${error.message}`));
        }
      })
      .on('error', (error) => {
        reject(new Error(`Error reading CSV file: ${error.message}`));
      });
  });

}

module.exports = { processCSVPositions };

//processCSVPositions is used to process the information regarding the positions of the csv positions
