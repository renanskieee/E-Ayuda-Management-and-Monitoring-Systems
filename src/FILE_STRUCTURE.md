# 📁 Complete File Structure & Component List

## 🗂️ Directory Structure

```
barangay-eayuda-portal/
│
├── 📄 index.html                  # HTML entry point
├── 📄 package.json                # Dependencies & scripts
├── 📄 vite.config.ts              # Vite configuration
├── 📄 tsconfig.json               # TypeScript config
├── 📄 tsconfig.node.json          # TypeScript Node config
├── 📄 README.md                   # Main documentation
├── 📄 SETUP.md                    # Setup instructions
├── 📄 FILE_STRUCTURE.md           # This file
│
├── 📁 src/
│   │
│   ├── 📄 main.tsx                # Application entry point
│   ├── 📄 App.tsx                 # Main router & logic
│   │
│   ├── 📁 styles/
│   │   └── 📄 globals.css         # Tailwind CSS + Custom styles
│   │
│   └── 📁 components/
│       │
│       ├── 📄 LoginPage.tsx               # Login screen
│       ├── 📄 Header.tsx                  # Main header (Barangay)
│       ├── 📄 Sidebar.tsx                 # Main sidebar (Barangay)
│       ├── 📄 SummaryCard.tsx             # Dashboard stat cards
│       ├── 📄 ApplicationsTable.tsx       # Applications table
│       ├── 📄 ApplicationDetailModal.tsx  # Application details modal
│       ├── 📄 ApplicationsPage.tsx        # Full applications page
│       ├── 📄 BeneficiariesPage.tsx       # Beneficiaries page
│       ├── 📄 ReportsPage.tsx             # Reports page
│       ├── 📄 SettingsPage.tsx            # Settings page
│       ├── 📄 ValidationPage.tsx          # Validation page
│       ├── 📄 LogoutModal.tsx             # Logout confirmation
│       │
│       ├── 📁 mswdo/                      # MSWDO System Components
│       │   ├── 📄 MswdoDashboard.tsx              # MSWDO Dashboard
│       │   ├── 📄 MswdoSidebar.tsx                # MSWDO Sidebar
│       │   ├── 📄 BeneficiaryList.tsx             # Import & manage beneficiaries
│       │   ├── 📄 VenueQueue.tsx                  # 3-window disbursement system
│       │   ├── 📄 DisbursementRecords.tsx         # Completed transactions
│       │   ├── 📄 QrVerification.tsx              # QR verification & list
│       │   ├── 📄 AuditLiquidation.tsx            # Audit & financial reports
│       │   ├── 📄 Notifications.tsx               # Notifications system
│       │   ├── 📄 TicketModal.tsx                 # Ticket/QR modal
│       │   └── 📄 ActionConfirmationModal.tsx     # Action confirmations
│       │
│       ├── 📁 lgu-mswdo/                  # LGU-MSWDO System Components
│       │   ├── 📄 LguMswdoSystem.tsx              # Main LGU system wrapper
│       │   ├── 📄 LguMswdoDashboard.tsx           # LGU Dashboard
│       │   ├── 📄 LguMswdoSidebar.tsx             # LGU Sidebar
│       │   ├── 📄 LguMswdoHeader.tsx              # LGU Header
│       │   ├── 📄 ReceivedLists.tsx               # Received applications
│       │   ├── 📄 ValidationCenter.tsx            # Validation with auto-verify
│       │   ├── 📄 ApprovalScheduling.tsx          # Batch approval
│       │   ├── 📄 PayoutSchedules.tsx             # Scheduled payouts
│       │   ├── 📄 FeedbackReturned.tsx            # Returned applications
│       │   └── 📄 Settings.tsx                    # LGU Settings
│       │
│       ├── 📁 figma/                      # Figma Assets (Protected)
│       │   └── 📄 ImageWithFallback.tsx           # Image component
│       │
│       └── 📁 ui/                         # UI Components (shadcn/ui)
│           ├── 📄 accordion.tsx
│           ├── 📄 alert-dialog.tsx
│           ├── 📄 alert.tsx
│           ├── 📄 avatar.tsx
│           ├── 📄 badge.tsx
│           ├── 📄 button.tsx
│           ├── 📄 calendar.tsx
│           ├── 📄 card.tsx
│           ├── 📄 checkbox.tsx
│           ├── 📄 dialog.tsx
│           ├── 📄 input.tsx
│           ├── 📄 label.tsx
│           ├── 📄 select.tsx
│           ├── 📄 table.tsx
│           ├── 📄 tabs.tsx
│           ├── 📄 textarea.tsx
│           ├── 📄 tooltip.tsx
│           └── ... (other UI components)
│
└── 📁 node_modules/                # Dependencies (auto-generated)
```

## 📋 Component Checklist

### ✅ Core Files (Required)
- [ ] `/index.html`
- [ ] `/package.json`
- [ ] `/vite.config.ts`
- [ ] `/tsconfig.json`
- [ ] `/tsconfig.node.json`
- [ ] `/src/main.tsx`
- [ ] `/src/App.tsx`
- [ ] `/src/styles/globals.css`

### ✅ Barangay Staff Components
- [ ] `/src/components/LoginPage.tsx`
- [ ] `/src/components/Header.tsx`
- [ ] `/src/components/Sidebar.tsx`
- [ ] `/src/components/SummaryCard.tsx`
- [ ] `/src/components/ApplicationsTable.tsx`
- [ ] `/src/components/ApplicationDetailModal.tsx`
- [ ] `/src/components/ApplicationsPage.tsx`
- [ ] `/src/components/BeneficiariesPage.tsx`
- [ ] `/src/components/ReportsPage.tsx`
- [ ] `/src/components/SettingsPage.tsx`
- [ ] `/src/components/LogoutModal.tsx`

### ✅ MSWDO Components
- [ ] `/src/components/mswdo/MswdoDashboard.tsx`
- [ ] `/src/components/mswdo/MswdoSidebar.tsx`
- [ ] `/src/components/mswdo/BeneficiaryList.tsx`
- [ ] `/src/components/mswdo/VenueQueue.tsx`
- [ ] `/src/components/mswdo/DisbursementRecords.tsx`
- [ ] `/src/components/mswdo/QrVerification.tsx`
- [ ] `/src/components/mswdo/AuditLiquidation.tsx`
- [ ] `/src/components/mswdo/Notifications.tsx`
- [ ] `/src/components/mswdo/TicketModal.tsx`
- [ ] `/src/components/mswdo/ActionConfirmationModal.tsx`

### ✅ LGU-MSWDO Components
- [ ] `/src/components/lgu-mswdo/LguMswdoSystem.tsx`
- [ ] `/src/components/lgu-mswdo/LguMswdoDashboard.tsx`
- [ ] `/src/components/lgu-mswdo/LguMswdoSidebar.tsx`
- [ ] `/src/components/lgu-mswdo/LguMswdoHeader.tsx`
- [ ] `/src/components/lgu-mswdo/ReceivedLists.tsx`
- [ ] `/src/components/lgu-mswdo/ValidationCenter.tsx`
- [ ] `/src/components/lgu-mswdo/ApprovalScheduling.tsx`
- [ ] `/src/components/lgu-mswdo/PayoutSchedules.tsx`
- [ ] `/src/components/lgu-mswdo/FeedbackReturned.tsx`
- [ ] `/src/components/lgu-mswdo/Settings.tsx`

### ✅ Protected/System Components
- [ ] `/src/components/figma/ImageWithFallback.tsx`

## 📊 Component Descriptions

### Main Application
| File | Purpose |
|------|---------|
| `main.tsx` | React DOM root, imports App & CSS |
| `App.tsx` | Main router, handles login state, office level routing |
| `globals.css` | Tailwind CSS v4 + custom styles |

### Barangay Staff System
| Component | Description |
|-----------|-------------|
| `LoginPage.tsx` | Login form with username/password & office selection |
| `Header.tsx` | Top navigation bar with branding & user info |
| `Sidebar.tsx` | Left navigation menu |
| `SummaryCard.tsx` | Dashboard statistics card component |
| `ApplicationsTable.tsx` | Table showing recent applications |
| `ApplicationDetailModal.tsx` | Modal showing full application details |
| `ApplicationsPage.tsx` | Full page for managing applications |
| `BeneficiariesPage.tsx` | List of approved beneficiaries |
| `ReportsPage.tsx` | Generate & view reports |
| `SettingsPage.tsx` | System configuration |
| `LogoutModal.tsx` | Logout confirmation dialog |

### MSWDO System
| Component | Description |
|-----------|-------------|
| `MswdoDashboard.tsx` | Overview of disbursement stats |
| `MswdoSidebar.tsx` | MSWDO-specific navigation |
| `BeneficiaryList.tsx` | Import CSV, manage approved applicants |
| `VenueQueue.tsx` | 3-window system (Verify → Authorize → Release) |
| `DisbursementRecords.tsx` | All completed transactions by assistance type |
| `QrVerification.tsx` | Search/verify released applicants with full list |
| `AuditLiquidation.tsx` | Financial reports & audit trails |
| `Notifications.tsx` | System alerts & updates |
| `TicketModal.tsx` | Display QR code & ticket for printing |
| `ActionConfirmationModal.tsx` | Confirm window actions |

### LGU-MSWDO System
| Component | Description |
|-----------|-------------|
| `LguMswdoSystem.tsx` | Complete LGU system wrapper |
| `LguMswdoDashboard.tsx` | Management overview & analytics |
| `LguMswdoSidebar.tsx` | LGU navigation menu |
| `LguMswdoHeader.tsx` | LGU top bar |
| `ReceivedLists.tsx` | View submitted application lists |
| `ValidationCenter.tsx` | Validate applications, auto-verify tracking |
| `ApprovalScheduling.tsx` | Batch approval by assistance type |
| `PayoutSchedules.tsx` | Manage scheduled payout dates |
| `FeedbackReturned.tsx` | Handle returned/rejected applications |
| `Settings.tsx` | LGU system settings |

## 🎨 Component Dependencies

### App.tsx imports:
```typescript
- LoginPage
- Header / Sidebar
- SummaryCard
- ApplicationsTable
- ApplicationDetailModal
- ApplicationsPage
- BeneficiariesPage
- ReportsPage
- SettingsPage
- LogoutModal
- MswdoDashboard
- MswdoSidebar
- All MSWDO components
- LguMswdoSystem
```

### MSWDO System imports:
```typescript
- Motion (animations)
- Lucide React (icons)
- Sonner (toasts)
- Recharts (charts)
```

### LGU System imports:
```typescript
- Motion (animations)
- Lucide React (icons)
- Sonner (toasts)
- React Hook Form
```

## 🔄 Data Flow Between Components

```
LoginPage
  ↓ (sets officeLevel)
App.tsx
  ├─→ Barangay Staff System
  │   ├─→ Header + Sidebar
  │   └─→ Dashboard/Pages
  │
  ├─→ MSWDO System
  │   ├─→ MswdoSidebar
  │   ├─→ BeneficiaryList → VenueQueue → DisbursementRecords
  │   └─→ QrVerification (reads from VenueQueue localStorage)
  │
  └─→ LGU-MSWDO System
      ├─→ LguMswdoSidebar + Header
      ├─→ ReceivedLists → ValidationCenter
      └─→ ApprovalScheduling → PayoutSchedules
```

## 💾 localStorage Keys

| Key | Used By | Purpose |
|-----|---------|---------|
| `venueQueueData` | VenueQueue, QrVerification | Queue management & verification |
| `disbursementRecords` | DisbursementRecords | Completed transactions |
| `beneficiaryLists` | BeneficiaryList | Imported beneficiaries |
| `receivedLists` | ReceivedLists | LGU received applications |
| `validatedApplicants` | ValidationCenter | Validated applications |
| `approvedSchedules` | PayoutSchedules | Payout schedules |

## 🎯 Priority Setup Order

### Phase 1: Core Setup
1. Create project structure
2. Install dependencies
3. Set up main.tsx, App.tsx
4. Add globals.css

### Phase 2: Login & Navigation
5. Add LoginPage.tsx
6. Add Header.tsx, Sidebar.tsx
7. Test login flow

### Phase 3: Barangay System
8. Add all Barangay components
9. Test navigation
10. Verify data flow

### Phase 4: MSWDO System
11. Add MswdoDashboard, MswdoSidebar
12. Add BeneficiaryList
13. Add VenueQueue
14. Add DisbursementRecords
15. Add QrVerification
16. Test complete workflow

### Phase 5: LGU System
17. Add LguMswdoSystem wrapper
18. Add all LGU components
19. Test validation workflow
20. Test batch approval

### Phase 6: Testing & Polish
21. Test all three systems
22. Verify localStorage persistence
23. Check responsive design
24. Final testing

## 📝 Notes

- **Protected files:** Do NOT modify `/src/components/figma/ImageWithFallback.tsx`
- **UI components:** The `/src/components/ui/` folder contains reusable UI components
- **Imports:** All component files are TypeScript (.tsx)
- **Naming:** Follow existing naming conventions
- **Styles:** Use Tailwind classes, check globals.css for custom tokens

## ✅ Verification

After copying all files, verify:
- [ ] All checkboxes above are marked
- [ ] No TypeScript errors when running `npm run dev`
- [ ] All three systems load correctly
- [ ] No 404 errors in browser console
- [ ] All navigation links work
- [ ] Data persists in localStorage

---

**Use this document as a checklist when setting up your project!**
