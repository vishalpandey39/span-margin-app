import React, { useState } from 'react';
import axios from 'axios';
import './SpanFileUpload.css';

const SpanFileUpload = () => {
  const [file, setFile] = useState(null);
  const [positionFile, setPositionFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [results, setResults] = useState(null);
  const [uploadMode, setUploadMode] = useState('single'); // 'single' or 'both'

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setUploadStatus(null);
    setResults(null);
  };

  const handlePositionFileChange = (e) => {
    setPositionFile(e.target.files[0]);
    setUploadStatus(null);
    setResults(null);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    
    if (uploadMode === 'both') {
      if (!file && !positionFile) {
        setUploadStatus({ type: 'error', message: 'Please select at least one file' });
        return;
      }
    } else {
      if (!file) {
        setUploadStatus({ type: 'error', message: 'Please select a file' });
        return;
      }
    }

    setUploading(true);
    setUploadStatus(null);

    try {
      let response;
      
      if (uploadMode === 'both' && file && positionFile) {
        // Upload both files
        const formData = new FormData();
        formData.append('spanFile', file);
        formData.append('positionFile', positionFile);
        
        response = await axios.post('/api/span/upload-both', formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
      } else {
        // Upload single file
        const formData = new FormData();
        if (file) {
          formData.append('spanFile', file);
        } else if (positionFile) {
          formData.append('spanFile', positionFile);
        }
        
        response = await axios.post('/api/span/upload', formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
      }

      setUploadStatus({ type: 'success', message: 'File(s) uploaded and processed successfully!' });
      setResults(response.data.results);
      
      // Refresh dashboard data after successful upload
      setTimeout(() => {
        window.location.href = '/';
      }, 2000);
    } catch (error) {
      setUploadStatus({
        type: 'error',
        message: error.response?.data?.error || 'Error uploading file. Please try again.'
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="span-upload-page">
      <div className="page-header">
        <h1 className="page-title">SPAN File Upload</h1>
        <p className="page-subtitle">Upload your SPAN file to process risk calculations</p>
      </div>

      <div className="upload-container">
        <div className="upload-mode-selector">
          <label>
            <input
              type="radio"
              value="single"
              checked={uploadMode === 'single'}
              onChange={(e) => setUploadMode(e.target.value)}
            />
            Single File Upload
          </label>
          <label>
            <input
              type="radio"
              value="both"
              checked={uploadMode === 'both'}
              onChange={(e) => setUploadMode(e.target.value)}
            />
            Upload Both (SPAN + Positions)
          </label>
        </div>

        <form onSubmit={handleUpload} className="upload-form">
          <div className="file-input-wrapper">
            <label htmlFor="spanFile" className="file-label">
              <span className="file-icon">📄</span>
              <span className="file-text">
                {file ? file.name : 'Choose SPAN File (CSV, XLSX, XLS, TXT, SPN, XML)'}
              </span>
            </label>
            <input
              type="file"
              id="spanFile"
              name="spanFile"
              accept=".csv,.xlsx,.xls,.txt,.spn,.xml"
              onChange={handleFileChange}
              className="file-input"
            />
          </div>

          {uploadMode === 'both' && (
            <div className="file-input-wrapper">
              <label htmlFor="positionFile" className="file-label">
                <span className="file-icon">📊</span>
                <span className="file-text">
                  {positionFile ? positionFile.name : 'Choose Position CSV File'}
                </span>
              </label>
              <input
                type="file"
                id="positionFile"
                name="positionFile"
                accept=".csv"
                onChange={handlePositionFileChange}
                className="file-input"
              />
            </div>
          )}

          {file && (
            <div className="file-info">
              <p><strong>SPAN File:</strong> {file.name}</p>
              <p><strong>Size:</strong> {(file.size / 1024).toFixed(2)} KB</p>
            </div>
          )}

          {positionFile && (
            <div className="file-info">
              <p><strong>Position File:</strong> {positionFile.name}</p>
              <p><strong>Size:</strong> {(positionFile.size / 1024).toFixed(2)} KB</p>
            </div>
          )}

          <button
            type="submit"
            disabled={!file || uploading}
            className="upload-button"
          >
            {uploading ? 'Uploading...' : 'Upload & Process'}
          </button>
        </form>

        {uploadStatus && (
          <div className={`status-message ${uploadStatus.type}`}>
            {uploadStatus.type === 'success' ? '✅' : '❌'} {uploadStatus.message}
          </div>
        )}

        {results && (
          <div className="results-container">
            <h3>Processing Results:</h3>
            {results.message && (
              <div className="info-message">
                <p>{results.message}</p>
              </div>
            )}
            <div className="results-grid">
              <div className="result-item">
                <span className="result-label">Total Clients:</span>
                <span className="result-value">{results.totalClients}</span>
              </div>
              <div className="result-item">
                <span className="result-label">Clients at Risk:</span>
                <span className="result-value risk">{results.clientsAtRisk}</span>
              </div>
              <div className="result-item">
                <span className="result-label">Total Shortfall:</span>
                <span className="result-value">₹{results.totalShortfall.toLocaleString('en-IN')}</span>
              </div>
              <div className="result-item">
                <span className="result-label">Total Positions:</span>
                <span className="result-value">{results.totalPositions}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpanFileUpload;
