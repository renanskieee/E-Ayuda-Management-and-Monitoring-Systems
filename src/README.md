# 🏛️ Barangay E-Ayuda Portal

A comprehensive web application for managing barangay assistance applications with three integrated systems for different office levels.

## 🎯 Overview

This portal provides a complete workflow for managing government assistance programs:

1. **Barangay Staff System** - Registration & Validation
2. **MSWDO System** - Disbursement & Monitoring  
3. **LGU-MSWDO System** - Management & Approval

## 🚀 Quick Start

### Prerequisites

- **Node.js** v18.0 or higher ([Download](https://nodejs.org/))
- **npm** v9.0 or higher (comes with Node.js)

### Installation

1. **Clone or download this repository**

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

4. **Open your browser:**
```
http://localhost:5173
```

## 🔐 Login Credentials

### Barangay Staff
- **Username:** `staff`
- **Password:** `staff123`
- **Office Level:** Barangay Staff (Registration & Validation)

### MSWDO
- **Username:** `mswdo`
- **Password:** `mswdo123`
- **Office Level:** MSWDO (Disbursement & Monitoring)

### LGU-MSWDO
- **Username:** `lgu`
- **Password:** `lgu123`
- **Office Level:** LGU-MSWDO Staff (Management and Approval)

## 📁 Project Structure

```
barangay-eayuda-portal/
├── src/
│   ├── components/
│   │   ├── barangay/          # Barangay Staff components
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── ...
│   │   ├── mswdo/             # MSWDO components
│   │   │   ├── MswdoDashboard.tsx
│   │   │   ├── BeneficiaryList.tsx
│   │   │   ├── VenueQueue.tsx
│   │   │   ├── DisbursementRecords.tsx
│   │   │   ├── QrVerification.tsx
│   │   │   └── ...
│   │   └── lgu-mswdo/         # LGU-MSWDO components
│   │       ├── LguMswdoDashboard.tsx
│   │       ├── ValidationCenter.tsx
│   │       ├── ApprovalScheduling.tsx
│   │       ├── PayoutSchedules.tsx
│   │       └── ...
│   ├── styles/
│   │   └── globals.css        # Tailwind CSS
│   ├── App.tsx                # Main router
│   └── main.tsx               # Entry point
├── package.json
├── vite.config.ts
├── tsconfig.json
└── index.html
```

## 🎨 Features

### Barangay Staff System
- ✅ Dashboard with application statistics
- ✅ Applications management
- ✅ Beneficiaries tracking
- ✅ Reports generation
- ✅ Settings configuration

### MSWDO System
- ✅ **Dashboard** - Overview of disbursement statistics
- ✅ **Beneficiary List** - Import and manage approved applicants
- ✅ **Venue & Queue Management** - 3-window cash disbursement system
  - Window 1: Verification
  - Window 2: Authorization
  - Window 3: Cash Release
- ✅ **Disbursement Records** - Track all completed transactions
- ✅ **QR Verification** - Verify released applicants with search/filter
- ✅ **Audit & Liquidation** - Financial reporting
- ✅ **Notifications** - Real-time updates

### LGU-MSWDO System
- ✅ **Dashboard** - Management overview
- ✅ **Received Lists** - View submitted applications
- ✅ **Validation Center** - Validate applications with auto-verification
- ✅ **Approval & Payout Scheduling** - Batch approve by assistance type
- ✅ **Payout Schedules** - Manage scheduled payouts
- ✅ **Feedback & Returned** - Handle returned applications

## 🛠️ Technology Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4.0** - Styling
- **Motion (Framer Motion)** - Animations
- **Lucide React** - Icons
- **Recharts** - Data visualization
- **Sonner** - Toast notifications
- **React Hook Form** - Form management
- **Vite** - Build tool

## 📊 Data Flow

```
Barangay Staff
    ↓ (Submit applications)
LGU-MSWDO
    ↓ (Validate & Approve)
MSWDO
    ↓ (Import to Beneficiary List)
Venue & Queue Management
    ↓ (Verification → Authorization → Cash Release)
Disbursement Records
    ↓ (Track completed transactions)
QR Verification
    ↓ (Verify released applicants)
```

## 🔄 Workflows

### MSWDO Disbursement Workflow
1. Import beneficiaries to Beneficiary List
2. Generate QR codes and tickets in Venue & Queue
3. Process through 3 windows:
   - Verification: Check documents
   - Authorization: Approve disbursement
   - Cash Release: Disburse funds
4. Auto-update Disbursement Records
5. Verify in QR Verification page

### LGU Approval Workflow
1. Receive lists from Barangay Staff
2. Validate applications (auto-verification available)
3. Batch approve by assistance type
4. Create payout schedules
5. Send to MSWDO for disbursement

## 🎯 Available Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Linting
npm run lint         # Run ESLint
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Design

The application is fully responsive and works on:
- 📱 Mobile devices (320px+)
- 💻 Tablets (768px+)
- 🖥️ Desktops (1024px+)
- 🖥️ Large screens (1440px+)

## 🔒 Security Features

- Authentication system with role-based access
- Office level selection determines system access
- Logout confirmation modal
- Session management with localStorage

## 🎨 Design System

### Colors
- **Primary Blue:** `#1F3C88`
- **Accent Blue:** `#3B82F6`
- **Success Green:** `#22C55E`
- **Warning Orange:** `#F97316`
- **Danger Red:** `#EF4444`

### Typography
- **Headings:** Poppins (700, 600)
- **Body:** Open Sans (400, 600)
- **UI Elements:** Inter (500, 600)

## 📝 Development Notes

### localStorage Keys Used
- `venueQueueData` - Venue & Queue Management data
- `disbursementRecords` - Completed disbursements
- `beneficiaryLists` - Imported beneficiary lists

### Component Naming Convention
- Barangay components: Direct naming (e.g., `Dashboard.tsx`)
- MSWDO components: Prefixed with `Mswdo` (e.g., `MswdoDashboard.tsx`)
- LGU components: Prefixed with `Lgu` (e.g., `LguMswdoDashboard.tsx`)

## 🐛 Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Kill process on port 5173
npx kill-port 5173
# Or change port in vite.config.ts
```

**Dependencies not installing:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Styles not loading:**
```bash
# Ensure globals.css is imported in main.tsx
import './styles/globals.css'
```

**TypeScript errors:**
```bash
# Rebuild TypeScript
npm run build
```

## 📦 Building for Production

```bash
# Create production build
npm run build

# Files will be in dist/ folder
# Deploy dist/ folder to your hosting service
```

### Deployment Options
- **Vercel** - Recommended
- **Netlify**
- **GitHub Pages**
- **Any static hosting service**

## 🤝 Contributing

This is a government project. For modifications or improvements, please follow the barangay's development guidelines.

## 📄 License

Government of the Philippines - Barangay E-Ayuda System

## 👥 Support

For technical support or questions:
- Contact your IT administrator
- Refer to the user manual
- Check the inline documentation

## 📅 Version

**Version:** 1.0.0  
**Last Updated:** January 2026  
**Status:** Production Ready

---

Built with ❤️ for Barangay E-Ayuda Services
