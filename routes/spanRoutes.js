const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const csv = require('csv-parser');
const XLSX = require('xlsx');
const SpanFile = require('../models/SpanFile');
const Client = require('../models/Client');
const { processSpanFile } = require('../utils/spanProcessor');
const { processCSVPositions } = require('../utils/csvPositionProcessor');
const { processXMLSpanFile } = require('../utils/xmlSpanProcessor');

// Configure multer for file uploads
const storage = multer.diskStorage({  
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'span-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.csv', '.xlsx', '.xls', '.txt', '.spn', '.xml'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only CSV, XLSX, XLS, TXT, SPN, and XML files are allowed.'));
    }
  },
  limits: {
    fileSize: 100 * 1024 * 1024 // 100MB limit for SPAN files
  }
});

// Upload SPAN file
router.post('/upload', upload.single('spanFile'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Save file metadata
    const spanFile = new SpanFile({
      filename: req.file.filename,
      originalName: req.file.originalname,
      filePath: req.file.path,
      fileSize: req.file.size
    });

    await spanFile.save();

    const ext = path.extname(req.file.originalname).toLowerCase();
    let results;

    // Process based on file type
    if (ext === '.csv' || ext === '.txt') {
      // Check if it's a position CSV file
      const firstLine = fs.readFileSync(req.file.path, 'utf8').split('\n')[0];
      if (firstLine.includes('ClntId') || firstLine.includes('ClientId')) {
        // It's a position CSV file
        results = await processCSVPositions(req.file.path);
      } else {
        // Regular CSV file
        results = await processSpanFile(req.file.path, req.file.originalname);
      }
    } else {
      // Process SPAN XML or other formats
      results = await processSpanFile(req.file.path, req.file.originalname);
    }

    // Update file record with processing results
    spanFile.processed = true;
    spanFile.totalClients = results.totalClients || 0;
    spanFile.clientsAtRisk = results.clientsAtRisk || 0;
    spanFile.totalShortfall = results.totalShortfall || 0;
    spanFile.totalPositions = results.totalPositions || 0;
    await spanFile.save();

    res.json({
      message: 'File uploaded and processed successfully',
      fileId: spanFile._id,
      results: results
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Upload both SPAN and Position files together
router.post('/upload-both', upload.fields([
  { name: 'spanFile', maxCount: 1 },
  { name: 'positionFile', maxCount: 1 }
]), async (req, res) => {
  try {
    if (!req.files.spanFile && !req.files.positionFile) {
      return res.status(400).json({ error: 'Please upload at least one file' });
    }

    let spanResults = null;
    let positionResults = null;

    // Process SPAN file if uploaded
    if (req.files.spanFile) {
      const spanFile = req.files.spanFile[0];
      const spanFileRecord = new SpanFile({
        filename: spanFile.filename,
        originalName: spanFile.originalname,
        filePath: spanFile.path,
        fileSize: spanFile.size
      });
      await spanFileRecord.save();

      const ext = path.extname(spanFile.originalname).toLowerCase();
      if (ext === '.spn' || ext === '.xml') {
        spanResults = await processXMLSpanFile(spanFile.path);
      } else {
        spanResults = await processSpanFile(spanFile.path, spanFile.originalname);
      }

    }

    // Process Position CSV file if uploaded
    if (req.files.positionFile) {
      const positionFile = req.files.positionFile[0];
      positionResults = await processCSVPositions(positionFile.path);
    }

    // Combine results
    const combinedResults = {
      totalClients: positionResults?.totalClients || spanResults?.totalClients || 0,
      clientsAtRisk: positionResults?.clientsAtRisk || spanResults?.clientsAtRisk || 0,
      totalShortfall: positionResults?.totalShortfall || spanResults?.totalShortfall || 0,
      totalPositions: positionResults?.totalPositions || spanResults?.totalPositions || 0,
      spanProcessed: !!spanResults,
      positionsProcessed: !!positionResults
    };

    res.json({
      message: 'Files uploaded and processed successfully',
      results: combinedResults
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all uploaded files
router.get('/files', async (req, res) => {
  try {
    const files = await SpanFile.find().sort({ uploadDate: -1 });
    res.json(files);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get file by ID
router.get('/files/:id', async (req, res) => {
  try {
    const file = await SpanFile.findById(req.params.id);
    if (!file) {
      return res.status(404).json({ error: 'File not found' });
    }
    res.json(file);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
