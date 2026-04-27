# Risk Dashboard - MERN Stack Application

A comprehensive risk monitoring dashboard application built with MongoDB, Express, React, and Node.js.

## Features

- **Risk Dashboard**: Real-time margin and risk monitoring
- **SPAN File Upload**: Upload and process SPAN files (CSV, XLSX, XLS, TXT)
- **Client Positions**: View all client positions and margins
- **Risk Reports**: Comprehensive risk analysis and metrics
- **Real-time Calculations**: Automatic calculation of risk metrics from uploaded files

## Tech Stack

- **Frontend**: React 18, React Router, Axios, Recharts
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **File Processing**: Multer, CSV Parser, XLSX

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Setup Instructions

1. **Install Backend Dependencies**
   ```bash
   npm install
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

3. **Configure Environment Variables**
   
   Create a `.env` file in the root directory (already created):
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/riskdashboard
   NODE_ENV=development
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system. If using MongoDB Atlas, update the `MONGODB_URI` in `.env`.

5. **Run the Application**

   **Option 1: Run separately**
   ```bash
   # Terminal 1 - Backend
   npm run dev
   
   # Terminal 2 - Frontend
   npm run client
   ```

   **Option 2: Run together**
   ```bash
   npm run dev-all
   ```

6. **Access the Application**
   
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Usage

1. **Upload SPAN File**
   - Navigate to "SPAN File" in the sidebar
   - Select a CSV, XLSX, XLS, or TXT file
   - Click "Upload & Process"
   - The system will automatically calculate risk metrics

2. **View Dashboard**
   - The dashboard displays:
     - Total Clients
     - Clients at Risk
     - Total Shortfall
     - Total Positions
   - Top Risky Clients panel
   - Shortfall Distribution chart

3. **View Positions**
   - Navigate to "Positions" to see all client positions and margins

4. **View Risk Report**
   - Navigate to "Risk Report" for comprehensive risk analysis

## SPAN File Format

The application supports multiple file formats:

### Position CSV Files
Your CSV file should include columns like:
- `ClntId` / `ClientId` - Client ID
- `TckrSymb` / `Symbol` - Trading symbol
- `OpngLngQty` / `OpnBuyTradgQty` - Long positions
- `OpngShrtQty` / `OpnSellTradgQty` - Short positions
- `OpngLngVal` / `OpnBuyTradgVal` - Long position values
- `OpngShrtVal` / `OpnSellTradgVal` - Short position values
- `PrmAmt` - Premium amount (margin/shortfall indicator)
- `DalyMrkToMktSettlmVal` - Mark to market value

### SPAN XML Files
Standard SPAN XML format files (`.spn`, `.xml`) containing:
- Risk parameters
- Portfolio definitions
- Risk arrays
- Account data (if present)

The system automatically detects file format and processes accordingly.

## API Endpoints

### SPAN File
- `POST /api/span/upload` - Upload and process SPAN file
- `GET /api/span/files` - Get all uploaded files
- `GET /api/span/files/:id` - Get file by ID

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/risky-clients` - Get top risky clients
- `GET /api/dashboard/shortfall-distribution` - Get shortfall distribution
- `GET /api/dashboard/clients` - Get all clients

## Project Structure

```
newapp/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── models/                 # MongoDB models
├── routes/                 # API routes
├── utils/                  # Utility functions
├── uploads/                # Uploaded files (created automatically)
├── server.js               # Express server
└── package.json            # Backend dependencies
```

## License

ISC
