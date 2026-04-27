const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const XLSX = require('xlsx');

/**
 * Analyze SPAN file structure to understand its format
 * Usage: node utils/analyzeSpanFile.js <file-path>
 */

function analyzeFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  
  console.log('\n=== SPAN File Analysis ===\n');
  console.log(`File: ${path.basename(filePath)}`);
  console.log(`Type: ${ext}\n`);

  if (ext === '.csv' || ext === '.txt') {
    analyzeCSV(filePath);
  } else if (ext === '.xlsx' || ext === '.xls') {
    analyzeExcel(filePath);
  } else {
    console.error('Unsupported file format. Please use CSV, TXT, XLSX, or XLS files.');
  }
}

function analyzeCSV(filePath) {
  const results = [];
  let rowCount = 0;
  const maxRows = 10; // Analyze first 10 rows

  fs.createReadStream(filePath)
    .pipe(csv())
    .on('data', (row) => {
      if (rowCount < maxRows) {
        results.push(row);
      }
      rowCount++;
    })
    .on('end', () => {
      if (results.length === 0) {
        console.log('No data found in file.');
        return;
      }

      console.log(`Total rows found: ${rowCount}`);
      console.log(`\nAnalyzing first ${Math.min(results.length, maxRows)} rows...\n`);

      // Get all column names from first row
      const columns = Object.keys(results[0]);
      console.log('=== Column Names ===');
      columns.forEach((col, index) => {
        console.log(`${index + 1}. "${col}"`);
      });

      console.log('\n=== Sample Data (First Row) ===');
      const firstRow = results[0];
      columns.forEach(col => {
        console.log(`${col}: ${firstRow[col]}`);
      });

      console.log('\n=== Column Mapping Suggestions ===');
      suggestMappings(columns, results[0]);
    })
    .on('error', (error) => {
      console.error('Error reading file:', error.message);
    });
}

function analyzeExcel(filePath) {
  try {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);

    if (data.length === 0) {
      console.log('No data found in file.');
      return;
    }

    console.log(`Total rows found: ${data.length}`);
    console.log(`\nAnalyzing first ${Math.min(data.length, 10)} rows...\n`);

    // Get all column names
    const columns = Object.keys(data[0]);
    console.log('=== Column Names ===');
    columns.forEach((col, index) => {
      console.log(`${index + 1}. "${col}"`);
    });

    console.log('\n=== Sample Data (First Row) ===');
    const firstRow = data[0];
    columns.forEach(col => {
      console.log(`${col}: ${firstRow[col]}`);
    });

    console.log('\n=== Column Mapping Suggestions ===');
    suggestMappings(columns, firstRow);
  } catch (error) {
    console.error('Error reading Excel file:', error.message);
  }
}

function suggestMappings(columns, sampleRow) {
  const mappings = {
    clientId: ['client id', 'clientid', 'client_id', 'clientid', 'client', 'id'],
    clientName: ['client name', 'clientname', 'client_name', 'name', 'client'],
    totalMargin: ['total margin', 'totalmargin', 'total_margin', 'margin', 'total'],
    availableMargin: ['available margin', 'availablemargin', 'available_margin', 'available'],
    shortfall: ['shortfall', 'short fall', 'short_fall', 'deficit'],
    positions: ['positions', 'position', 'pos']
  };

  console.log('\nSuggested mappings:');
  Object.keys(mappings).forEach(key => {
    const found = columns.find(col => 
      mappings[key].some(term => col.toLowerCase().includes(term.toLowerCase()))
    );
    if (found) {
      console.log(`✓ ${key}: "${found}"`);
    } else {
      console.log(`✗ ${key}: NOT FOUND`);
    }
  });

  console.log('\n=== All Available Columns ===');
  columns.forEach(col => {
    const value = sampleRow[col];
    const type = typeof value === 'number' ? 'number' : 'string';
    console.log(`"${col}" (${type}): ${value}`);
  });
}

// Main execution
const filePath = process.argv[2];

if (!filePath) {
  console.log('Usage: node utils/analyzeSpanFile.js <file-path>');
  console.log('Example: node utils/analyzeSpanFile.js ../span_file.csv');
  process.exit(1);
}

if (!fs.existsSync(filePath)) {
  console.error(`File not found: ${filePath}`);
  process.exit(1);
}

analyzeFile(filePath);
