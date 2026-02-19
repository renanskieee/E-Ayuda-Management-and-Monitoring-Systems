# 📋 Complete Setup Guide

## 🎯 Step-by-Step Installation

### Step 1: Install Node.js

**Windows:**
1. Go to https://nodejs.org/
2. Download the LTS version (v18 or higher)
3. Run the installer
4. Follow the installation wizard
5. Verify installation:
   ```bash
   node --version
   npm --version
   ```

**macOS:**
```bash
# Using Homebrew
brew install node

# Or download from https://nodejs.org/
```

**Linux (Ubuntu/Debian):**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Step 2: Download Project Files

**Option A: If you have the project folder**
- Navigate to the project folder in your terminal/command prompt

**Option B: If you received a ZIP file**
1. Extract the ZIP file
2. Open terminal/command prompt
3. Navigate to the extracted folder:
   ```bash
   cd path/to/barangay-eayuda-portal
   ```

### Step 3: Install Dependencies

```bash
npm install
```

**This will install:**
- React & React DOM
- TypeScript
- Tailwind CSS
- Motion (animations)
- Lucide React (icons)
- Recharts (graphs)
- Sonner (notifications)
- React Hook Form
- React Router DOM
- Vite (build tool)

**Expected output:**
```
added 300+ packages in 2m
```

### Step 4: Start Development Server

```bash
npm run dev
```

**Expected output:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### Step 5: Open in Browser

1. Open your web browser
2. Go to: `http://localhost:5173/`
3. You should see the login page

### Step 6: Test the Application

**Test Barangay Staff System:**
1. Username: `staff`
2. Password: `staff123`
3. Select: "Barangay Staff (Registration & Validation)"
4. Click Login

**Test MSWDO System:**
1. Logout (click logout icon in sidebar)
2. Username: `mswdo`
3. Password: `mswdo123`
4. Select: "MSWDO (Disbursement & Monitoring)"
5. Click Login

**Test LGU-MSWDO System:**
1. Logout
2. Username: `lgu`
3. Password: `lgu123`
4. Select: "LGU-MSWDO Staff (Management and Approval)"
5. Click Login

## 🔍 Verification Checklist

After setup, verify these features work:

### ✅ Barangay Staff System
- [ ] Can see dashboard with statistics cards
- [ ] Applications table loads
- [ ] Can click on applications to see details
- [ ] Sidebar navigation works
- [ ] Can logout successfully

### ✅ MSWDO System
- [ ] Dashboard shows disbursement statistics
- [ ] Can import beneficiaries to Beneficiary List
- [ ] Venue & Queue Management works
- [ ] Can process through 3 windows
- [ ] Disbursement Records shows completed transactions
- [ ] QR Verification shows released applicants
- [ ] Search and filter work

### ✅ LGU-MSWDO System
- [ ] Dashboard loads
- [ ] Validation Center shows applications
- [ ] Can validate applications
- [ ] Approval & Scheduling shows batches
- [ ] "Mark Batch Ready" button works
- [ ] Payout Schedules displays

## 🎨 File Structure Check

Make sure you have these folders/files:

```
barangay-eayuda-portal/
├── node_modules/          ← Created after npm install
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── LoginPage.tsx
│   │   ├── mswdo/
│   │   │   ├── MswdoDashboard.tsx
│   │   │   ├── MswdoSidebar.tsx
│   │   │   ├── BeneficiaryList.tsx
│   │   │   ├── VenueQueue.tsx
│   │   │   ├── DisbursementRecords.tsx
│   │   │   └── QrVerification.tsx
│   │   └── lgu-mswdo/
│   │       ├── LguMswdoSystem.tsx
│   │       ├── LguMswdoDashboard.tsx
│   │       └── ...
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## 🚨 Common Issues & Solutions

### Issue 1: "npm: command not found"
**Solution:** Node.js not installed properly
```bash
# Reinstall Node.js from https://nodejs.org/
# Then verify:
node --version
npm --version
```

### Issue 2: "Cannot find module"
**Solution:** Dependencies not installed
```bash
# Delete and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue 3: "Port 5173 already in use"
**Solution:** Another app using the port
```bash
# Option A: Kill the process
npx kill-port 5173

# Option B: Use different port
# Edit vite.config.ts, add:
server: {
  port: 3000
}
```

### Issue 4: "Module not found: lucide-react"
**Solution:** Install missing dependency
```bash
npm install lucide-react
```

### Issue 5: Blank white page
**Solution:** Check browser console
1. Press F12 to open DevTools
2. Look for errors in Console tab
3. Check if `main.tsx` imports `App.tsx` correctly
4. Verify `globals.css` is imported

### Issue 6: Styles not applying
**Solution:** Tailwind CSS issue
```bash
# Make sure globals.css is imported in main.tsx
# Check that it contains @import "tailwindcss";
```

### Issue 7: TypeScript errors
**Solution:** Type checking issues
```bash
# Try building
npm run build

# If errors persist, check tsconfig.json
```

## 🔄 Update Project

If you receive updated files:

```bash
# 1. Stop development server (Ctrl + C)

# 2. Pull new changes or copy updated files

# 3. Reinstall dependencies (if package.json changed)
npm install

# 4. Restart server
npm run dev
```

## 🌐 Access from Other Devices

To access from phone/tablet on same network:

```bash
# Start with host flag
npm run dev -- --host

# You'll see:
# ➜  Local:   http://localhost:5173/
# ➜  Network: http://192.168.1.100:5173/  ← Use this on other devices
```

## 📱 Testing on Mobile

1. Get your computer's IP address
   - **Windows:** `ipconfig`
   - **Mac/Linux:** `ifconfig` or `ip addr`

2. Start server with host flag:
   ```bash
   npm run dev -- --host
   ```

3. On your phone/tablet:
   - Connect to same WiFi network
   - Open browser
   - Go to: `http://YOUR_IP:5173`
   - Example: `http://192.168.1.100:5173`

## 🏗️ Production Build

When ready to deploy:

```bash
# 1. Create production build
npm run build

# 2. Test production build locally
npm run preview

# 3. Deploy dist/ folder to hosting service
```

## 📊 Performance Tips

**For better performance:**

1. **Use Chrome/Edge** (best React DevTools support)
2. **Close unused browser tabs**
3. **Disable unnecessary browser extensions**
4. **Clear browser cache** if needed (Ctrl+Shift+Delete)

## 🎓 Learning Resources

**If you're new to the project:**

1. **React Basics:** https://react.dev/learn
2. **TypeScript:** https://www.typescriptlang.org/docs/
3. **Tailwind CSS:** https://tailwindcss.com/docs

## 📞 Getting Help

**Before asking for help, try:**

1. ✅ Check this setup guide
2. ✅ Read error messages carefully
3. ✅ Check browser console (F12)
4. ✅ Restart development server
5. ✅ Clear browser cache
6. ✅ Reinstall dependencies

**Still stuck?**

Include these details when asking for help:
- Operating System (Windows/Mac/Linux)
- Node.js version (`node --version`)
- npm version (`npm --version`)
- Error message (full text)
- Screenshot of error
- What you were trying to do

## ✅ Final Checklist

Before considering setup complete:

- [ ] Node.js installed (v18+)
- [ ] npm installed (v9+)
- [ ] Project dependencies installed
- [ ] Development server starts without errors
- [ ] Can access http://localhost:5173
- [ ] Login page displays correctly
- [ ] Can login with all three user types
- [ ] All three systems are accessible
- [ ] No console errors in browser
- [ ] Sidebar navigation works
- [ ] Data persists in localStorage

## 🎉 Success!

If all checklist items are complete, your setup is successful!

**Next steps:**
1. Explore all three systems
2. Test the workflows
3. Review the README.md for feature details
4. Start customizing for your barangay

---

**Need more help?** Refer to README.md or contact your IT administrator.
