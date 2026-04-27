# Setup Instructions - Risk Dashboard MERN App

## Prerequisites
- Node.js (v14 or higher)
- MongoDB running locally on default port (27017)
- npm or yarn

## Step 1: Install Backend Dependencies
```bash
npm install
```

## Step 2: Install Frontend Dependencies
```bash
cd client
npm install
cd ..
```

## Step 3: Start MongoDB
Make sure MongoDB is running locally:
- **Windows**: MongoDB service should be running, or start with `mongod`
- **Check**: MongoDB should be accessible at `mongodb://localhost:27017`

## Step 4: Run the Application

### Option A: Run Both Together (Recommended)
```bash
npm run dev-all
```

### Option B: Run Separately
**Terminal 1 (Backend):**
```bash
npm run dev
```

**Terminal 2 (Frontend):**
```bash
npm run client
```

## Step 5: Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## Step 6: Upload Files

### Upload Position CSV File
1. Go to "SPAN File" page
2. Select "Single File Upload"
3. Upload your CSV file: `Position_NCL_FO_0_CM_06432_20260109_F_0000.csv`
4. Click "Upload & Process"

### Upload Both Files (SPAN + Positions)
1. Go to "SPAN File" page
2. Select "Upload Both (SPAN + Positions)"
3. Upload SPAN file: `nsccl.20260202.i01.spn`
4. Upload Position CSV file
5. Click "Upload & Process"

## File Formats Supported
- **SPAN Files**: `.spn`, `.xml`
- **Position Files**: `.csv` (with ClntId column)
- **Other Formats**: `.csv`, `.xlsx`, `.xls`, `.txt`

## MongoDB Database
- **Database Name**: `riskdashboard`
- **Collections**: 
  - `clients` - Client data with positions and margins
  - `spanfiles` - Uploaded file metadata

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running: `mongod` or check MongoDB service
- Check if port 27017 is available
- Verify MongoDB is installed correctly

### Port Already in Use
- Backend: Change PORT in `.env` file
- Frontend: React will automatically use next available port

### File Upload Issues
- Check file size (max 100MB for SPAN files)
- Verify file format is supported
- Check browser console for errors

## Features
✅ Upload SPAN XML files
✅ Upload Position CSV files
✅ Upload both files together
✅ Real-time risk calculations
✅ Dashboard with metrics
✅ Top risky clients panel
✅ Shortfall distribution chart
✅ Client positions view
✅ Risk reports

## Notes
- Data persists in MongoDB
- Uploaded files are stored in `uploads/` folder
- Dashboard updates automatically after file upload
- All calculations are done server-side
