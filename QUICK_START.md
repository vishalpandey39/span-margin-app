# Quick Start Guide

## 🚀 Quick Setup (3 Steps)

### 1. Install Dependencies
```bash
# Install backend dependencies
npm install

# Install frontend dependencies  
cd client && npm install && cd ..
```

### 2. Start MongoDB
Make sure MongoDB is running locally on port 27017.

**Windows:**
- Check if MongoDB service is running
- Or start manually: `mongod`

### 3. Run the App
```bash
npm run dev-all
```

That's it! App will be available at:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000

## 📁 Upload Your Files

### Option 1: Upload Position CSV Only
1. Go to "SPAN File" page
2. Select "Single File Upload"
3. Upload: `Position_NCL_FO_0_CM_06432_20260109_F_0000.csv`
4. Click "Upload & Process"

### Option 2: Upload Both Files
1. Go to "SPAN File" page  
2. Select "Upload Both (SPAN + Positions)"
3. Upload SPAN file: `nsccl.20260202.i01.spn`
4. Upload Position CSV: `Position_NCL_FO_0_CM_06432_20260109_F_0000.csv`
5. Click "Upload & Process"

## ✅ What You Get

After upload, you'll see:
- ✅ Total Clients count
- ✅ Clients at Risk count
- ✅ Total Shortfall amount
- ✅ Total Positions count
- ✅ Top Risky Clients list
- ✅ Shortfall Distribution chart

All data is saved in MongoDB and displayed on Dashboard!

## 🎨 UI Features

- **Dashboard**: Real-time risk metrics
- **SPAN File Upload**: Upload and process files
- **Positions**: View all client positions
- **Risk Report**: Detailed risk analysis

## 📊 Data Processing

The app processes:
- **CSV Position Files**: Extracts client positions, margins, and shortfalls
- **SPAN XML Files**: Processes risk parameters (if account data present)
- **Combined**: Uses both files for comprehensive risk analysis

## 🔧 Troubleshooting

**MongoDB not connecting?**
- Check if MongoDB is running: `mongod`
- Verify port 27017 is available
- Check MongoDB service status

**Port already in use?**
- Change PORT in `.env` file
- Frontend will auto-use next available port

**Files not uploading?**
- Check file size (max 100MB)
- Verify file format is supported
- Check browser console for errors

## 📝 File Formats Supported

- `.csv` - Position files
- `.spn` - SPAN XML files  
- `.xml` - XML files
- `.xlsx`, `.xls` - Excel files
- `.txt` - Text files

---

**Ready to go!** 🎉
