import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import SpanFileUpload from './pages/SpanFileUpload';
import Positions from './pages/Positions';
import RiskReport from './pages/RiskReport';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/span-file" element={<SpanFileUpload />} />
            <Route path="/positions" element={<Positions />} />
            <Route path="/risk-report" element={<RiskReport />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
