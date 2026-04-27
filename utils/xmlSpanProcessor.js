const fs = require('fs');
const { parseString } = require('xml2js');
const Client = require('../models/Client');

/**
 * Process XML SPAN file format
 * SPAN files from exchanges contain risk parameters for margin calculations
 * This processor extracts portfolio information and risk data
 */
async function processXMLSpanFile(filePath) {
  return new Promise((resolve, reject) => {
    try {
      // For large files, use streaming parser
      const xmlData = fs.readFileSync(filePath, 'utf8');
      
      parseString(xmlData, { 
        explicitArray: false,
        mergeAttrs: true,
        explicitRoot: true,
        trim: true,
        normalize: true
      }, async (err, result) => {
        if (err) {
          reject(new Error(`XML parsing error: ${err.message}`));
          return;
        }

        try {
          const spanFile = result.spanFile || result;
          
          // Extract file metadata
          const fileFormat = spanFile.fileFormat || 'Unknown';
          const created = spanFile.created || '';
          
          console.log(`Processing SPAN file format: ${fileFormat}, Created: ${created}`);
          
          let totalClients = 0;
          let clientsAtRisk = 0;
          let totalShortfall = 0;
          let totalPositions = 0;
          
          
          // SPAN XML files typically contain:
          // 1. Definitions (currencies, portfolios)
          // 2. Risk arrays for portfolios
          // 3. Sometimes account/group data at the end
          
          // Look for group/account data (if present)
          if (spanFile.group) {
            const groups = Array.isArray(spanFile.group) ? spanFile.group : [spanFile.group];
            
            for (const group of groups) {
              if (group.acct) {
                const accounts = Array.isArray(group.acct) ? group.acct : [group.acct];
                
                for (const account of accounts) {
                  const accountId = account.ac || account.accountId || account.id || `ACC_${totalClients + 1}`;
                  const accountName = account.name || accountId;
                  
                  // Extract margin and risk data
                  const totalMargin = parseFloat(account.totalMargin || account.margin || account.m || account.scanRisk || 0);
                  const availableMargin = parseFloat(account.availableMargin || account.available || account.a || 0);
                  const shortfall = parseFloat(account.shortfall || account.s || Math.max(0, totalMargin - availableMargin));
                  
                  // Count positions
                  const positions = account.positions || account.pos || [];
                  const positionCount = Array.isArray(positions) ? positions.length : (positions ? 1 : 0);
                  
                  totalClients++;
                  totalPositions += positionCount || 1;
                  
                  if (shortfall > 0 || availableMargin < 0) {
                    clientsAtRisk++;
                    totalShortfall += shortfall;
                  }
                  
                  // Save client data
                  await Client.findOneAndUpdate(
                    { clientId: accountId },
                    {
                      clientId: accountId,
                      clientName: accountName,
                      totalMargin,
                      availableMargin,
                      shortfall,
                      isAtRisk: shortfall > 0 || availableMargin < 0,
                      positions: positionCount > 0 ? positions : [],
                      lastUpdated: new Date()
                    },
                    { upsert: true, new: true }
                  );
                }
              }
            }
          }
          
          // If no account data, this is a risk parameter file
          // Store it for future use but return appropriate message
          if (totalClients === 0) {
            console.log('SPAN file is a risk parameter file (contains portfolio definitions and risk arrays)');
            console.log('This file is used for margin calculations but does not contain client positions');
            
            // You might want to store the risk parameters for later use
            // For now, we'll return a message
            resolve({
              totalClients: 0,
              clientsAtRisk: 0,
              totalShortfall: 0,
              totalPositions: 0,
              message: 'SPAN risk parameter file processed successfully. This file contains risk arrays for margin calculations. To calculate client risk, please upload client position data separately (CSV/Excel format with Client ID, Positions, and Margin columns).',
              isRiskParameterFile: true
            });
          } else {
            resolve({
              totalClients,
              clientsAtRisk,
              totalShortfall,
              totalPositions
            });
          }
        } catch (processError) {
          reject(new Error(`Error processing SPAN data: ${processError.message}`));
        }
      });
    } catch (error) {
      reject(new Error(`Error reading file: ${error.message}`));
    }
  });
}

module.exports = { processXMLSpanFile };
