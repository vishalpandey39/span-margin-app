# VSCode Me App Kaise Run Karein - Complete Guide

## Prerequisites Check
1. ✅ Node.js installed hai (check: `node --version`)
2. ✅ MongoDB locally running hai (port 27017)
3. ✅ VSCode me project folder open hai

## Step-by-Step Instructions

### Step 1: Terminal Kholo VSCode Me

**VSCode me Terminal open karne ke liye:**
- Press `Ctrl + `` (backtick) 
- Ya top menu se: `Terminal` → `New Terminal`
- Ya right-click karke: `Open in Integrated Terminal`

### Step 2: Backend Dependencies Install Karo

**Terminal me ye command run karo:**
```bash
npm install
```

Ye sab backend packages install karega (express, mongoose, etc.)

### Step 3: Frontend Dependencies Install Karo

**Same terminal me ya naya terminal me:**
```bash
cd client
npm install
cd ..
```

### Step 4: MongoDB Check Karo

**MongoDB running hai ya nahi check karo:**
- Windows me MongoDB service check karo
- Ya manually start karo: `mongod`
- Agar MongoDB running nahi hai, to start karo pehle

### Step 5: Backend Run Karo (Terminal 1)

**VSCode me pehla terminal:**
```bash
npm run dev
```

Ya agar nodemon nahi hai:
```bash
node server.js
```

**Success message dikhega:**
```
✅ MongoDB Connected Successfully
📊 Database: mongodb://localhost:27017/riskdashboard
🚀 Server running on port 5000
🌐 API available at http://localhost:5000/api
```

### Step 6: Frontend Run Karo (Terminal 2)

**VSCode me naya terminal kholo:**
- `Terminal` → `New Terminal` (ya `Ctrl + Shift + ``)

**Naye terminal me:**
```bash
cd client
npm start
```

**Success message dikhega:**
```
Compiled successfully!
You can now view risk-dashboard-client in the browser.
  Local:            http://localhost:3000
```

### Step 7: Browser Me Open Karo

Browser automatically khul jayega, ya manually open karo:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

---

## VSCode Terminal Setup (Visual Guide)

### Option 1: Single Terminal (Split View)
```
Terminal 1 (Backend):
┌─────────────────────────────┐
│ npm run dev                 │
│ ✅ MongoDB Connected        │
│ 🚀 Server on port 5000     │
└─────────────────────────────┘

Terminal 2 (Frontend):
┌─────────────────────────────┐
│ cd client                   │
│ npm start                   │
│ Compiled successfully!     │
│ Local: http://localhost:3000│
└─────────────────────────────┘
```

### Option 2: VSCode Terminal Split
1. Pehla terminal kholo (`Ctrl + ``)
2. Terminal ko split karo: Terminal icon pe click → "Split Terminal"
3. Left side: Backend (`npm run dev`)
4. Right side: Frontend (`cd client && npm start`)

---

## Quick Commands Reference

### Backend Start:
```bash
npm run dev
```

### Frontend Start:
```bash
cd client
npm start
```

### Dono Ek Saath (Alternative):
```bash
npm run dev-all
```
(Iske liye `concurrently` package chahiye)

---

## Troubleshooting

### Problem: Port Already in Use
**Solution:**
- Backend: `.env` file me PORT change karo
- Frontend: React automatically next port use karega

### Problem: MongoDB Connection Error
**Solution:**
```bash
# MongoDB start karo
mongod

# Ya Windows service check karo
services.msc → MongoDB
```

### Problem: npm install Error
**Solution:**
```bash
# Clear cache
npm cache clean --force

# Phir se install
npm install
```

### Problem: Frontend Port 3000 Busy
**Solution:**
- React automatically port 3001 use karega
- Ya manually: `PORT=3001 npm start`

---

## VSCode Tips

### 1. Multiple Terminals Manage Karo
- `Ctrl + Shift + `` - Naya terminal
- `Ctrl + PageUp/PageDown` - Terminal switch karo
- Terminal dropdown se specific terminal select karo

### 2. Debugging Setup
**Backend debug ke liye:**
- `.vscode/launch.json` create karo
- Breakpoints set karo
- F5 press karo debug start karne ke liye

### 3. Auto-save Enable Karo
- `File` → `Auto Save` enable karo
- Code changes automatically save honge

---

## File Structure Reference

```
newapp/
├── server.js          ← Backend entry point
├── package.json       ← Backend dependencies
├── .env              ← Environment variables
├── routes/           ← API routes
├── models/           ← MongoDB models
├── utils/            ← Processors
└── client/           ← Frontend React app
    ├── package.json  ← Frontend dependencies
    ├── src/         ← React source code
    └── public/      ← Static files
```

---

## Success Checklist

- [ ] Backend dependencies installed (`npm install`)
- [ ] Frontend dependencies installed (`cd client && npm install`)
- [ ] MongoDB running locally
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Browser me app open ho gaya
- [ ] Dashboard page load ho raha hai

---

**Ab app ready hai! Files upload karke test karo! 🚀**
