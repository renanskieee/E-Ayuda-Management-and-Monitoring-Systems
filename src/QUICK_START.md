# ⚡ Quick Start Guide

## 🎯 Get Running in 5 Minutes!

### Prerequisites

- ✅ Node.js v18+ installed ([Download](https://nodejs.org/))
- ✅ Basic terminal/command prompt knowledge

### Installation Steps

```bash
# 1. Create project folder
mkdir barangay-eayuda-portal
cd barangay-eayuda-portal

# 2. Create folder structure
mkdir -p src/components/{mswdo,lgu-mswdo,figma}
mkdir -p src/styles

# 3. Copy all files from conversation to appropriate folders
# (See FILE_STRUCTURE.md for complete list)

# 4. Install dependencies
npm install

# 5. Start development server
npm run dev

# 6. Open browser to http://localhost:5173
```

## 🔑 Login

| User Type          | Username | Password   | Office Level                               |
| ------------------ | -------- | ---------- | ------------------------------------------ |
| **Barangay Staff** | `staff`  | `staff123` | Barangay Staff (Registration & Validation) |
| **MSWDO**          | `mswdo`  | `mswdo123` | MSWDO (Disbursement & Monitoring)          |
| **LGU-MSWDO**      | `lgu`    | `lgu123`   | LGU-MSWDO Staff (Management and Approval)  |

## 📋 Essential Files

### Configuration (Root)

```
package.json          ← Dependencies
vite.config.ts        ← Build config
tsconfig.json         ← TypeScript config
index.html            ← HTML template
```

### Source Files

```
src/
├── main.tsx          ← Entry point
├── App.tsx           ← Main router
└── styles/
    └── globals.css   ← Tailwind + styles
```

### Components

```
src/components/
├── LoginPage.tsx, Header.tsx, Sidebar.tsx, etc.
├── mswdo/           ← 10 MSWDO components
├── lgu-mswdo/       ← 10 LGU components
└── figma/           ← 1 image component
```

## ✅ Quick Checklist

- [ ] Node.js v18+ installed
- [ ] Project folder created
- [ ] All files copied from conversation
- [ ] `npm install` completed
- [ ] `npm run dev` running
- [ ] Browser shows login page
- [ ] Can login with test credentials
- [ ] All three systems accessible

## 🔥 Fast Testing

### Test Barangay System (1 min)

1. Login: `staff` / `staff123`
2. See dashboard with statistics
3. Click application in table
4. Modal opens with details
5. Navigate through sidebar

### Test MSWDO System (2 min)

1. Logout, login: `mswdo` / `mswdo123`
2. Go to Beneficiary List
3. Click "Import CSV" → Upload sample data
4. Go to Venue & Queue Management
5. Click "Generate Tickets" for any applicant
6. Process through 3 windows
7. Check Disbursement Records
8. Go to QR Verification
9. See released applicant in list

### Test LGU System (1 min)

1. Logout, login: `lgu` / `lgu123`
2. Go to Validation Center
3. Validate an application
4. Go to Approval & Payout Scheduling
5. See batches grouped by assistance type
6. Click "Mark Batch Ready"
7. Check Payout Schedules

## 🚨 Quick Fixes

### Server won't start

```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Port 5173 in use

```bash
npx kill-port 5173
npm run dev
```

### Blank white page

- Press F12 (DevTools)
- Check Console for errors
- Verify `globals.css` imported in `main.tsx`

### Styles broken

- Check `globals.css` has `@import "tailwindcss";`
- Restart dev server

## 📱 Mobile Testing

```bash
# Start with network access
npm run dev -- --host

# On phone, open:
http://YOUR_COMPUTER_IP:5173
```

## 🎓 Learn More

- **Full Setup:** See `SETUP.md`
- **File Structure:** See `FILE_STRUCTURE.md`
- **Features:** See `README.md`
- **Download:** See `DOWNLOAD_INSTRUCTIONS.md`

## 💡 Pro Tips

1. **Use Chrome DevTools** (F12) for debugging
2. **Check browser console** first when something breaks
3. **localStorage** persists data - check Application tab in DevTools
4. **Restart dev server** after config changes
5. **Clear browser cache** if styles look wrong

## 🎯 Success Indicators

✅ Terminal shows no errors  
✅ Browser console shows no red errors  
✅ Login page styled correctly  
✅ Can switch between all 3 systems  
✅ Navigation sidebar works  
✅ Data persists after refresh

## 🚀 Production Build

```bash
npm run build
npm run preview  # Test production build locally

# Deploy dist/ folder to:
# - Vercel
# - Netlify
# - Any static hosting
```

## 📞 Getting Help

**Before asking:**

1. Check error message in terminal
2. Check browser console (F12)
3. Read SETUP.md
4. Try quick fixes above

**When asking for help, provide:**

- Operating system
- Node.js version: `node --version`
- Complete error message
- What you were trying to do

---

## 🎉 You're Ready!

Follow the steps above and you'll have a working Barangay E-Ayuda Portal in minutes!

**Next:** Explore features, test workflows, customize for your barangay!