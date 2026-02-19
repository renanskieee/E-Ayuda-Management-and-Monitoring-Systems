import { useState } from 'react';
import { FileText, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Toaster, toast } from 'sonner@2.0.3';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { SummaryCard } from './components/SummaryCard';
import { ApplicationsTable } from './components/ApplicationsTable';
import { ApplicationDetailModal } from './components/ApplicationDetailModal';
import { ApplicationsPage } from './components/ApplicationsPage';
import { BeneficiariesPage } from './components/BeneficiariesPage';
import { ReportsPage } from './components/ReportsPage';
import { SettingsPage } from './components/SettingsPage';
import { LoginPage } from './components/LoginPage';
import { LogoutModal } from './components/LogoutModal';
import { MswdoDashboard } from './components/mswdo/MswdoDashboard';
import { MswdoSidebar } from './components/mswdo/MswdoSidebar';
import { BeneficiaryList } from './components/mswdo/BeneficiaryList';
import { VenueQueue } from './components/mswdo/VenueQueue';
import { DisbursementRecords } from './components/mswdo/DisbursementRecords';
import { QrVerification } from './components/mswdo/QrVerification';
import { AuditLiquidation } from './components/mswdo/AuditLiquidation';
import { Notifications } from './components/mswdo/Notifications';
import { LguMswdoSystem } from './components/lgu-mswdo/LguMswdoSystem';

interface Application {
  id: string;
  residentName: string;
  assistanceType: string;
  dateApplied: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  address?: string;
  contactNumber?: string;
  reason?: string;
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [officeLevel, setOfficeLevel] = useState('Barangay Staff ( Registration & Validation )');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [applications, setApplications] = useState<Application[]>([
    {
      id: '#EA-2024-001',
      residentName: 'Maria Santos',
      assistanceType: 'Food Assistance',
      dateApplied: 'Jan 15, 2024',
      status: 'Pending',
    },
    {
      id: '#EA-2024-002',
      residentName: 'Juan Cruz',
      assistanceType: 'Medical Assistance',
      dateApplied: 'Jan 14, 2024',
      status: 'Approved',
    },
    {
      id: '#EA-2024-003',
      residentName: 'Ana Reyes',
      assistanceType: 'Educational Assistance',
      dateApplied: 'Jan 13, 2024',
      status: 'Approved',
    },
    {
      id: '#EA-2024-004',
      residentName: 'Pedro Gonzales',
      assistanceType: 'Food Assistance',
      dateApplied: 'Jan 12, 2024',
      status: 'Pending',
    },
    {
      id: '#EA-2024-005',
      residentName: 'Rosa Martinez',
      assistanceType: 'Medical Assistance',
      dateApplied: 'Jan 11, 2024',
      status: 'Rejected',
    },
    {
      id: '#EA-2024-006',
      residentName: 'Carlos Villanueva',
      assistanceType: 'Food Assistance',
      dateApplied: 'Jan 10, 2024',
      status: 'Pending',
    },
    {
      id: '#EA-2024-007',
      residentName: 'Lisa Garcia',
      assistanceType: 'Educational Assistance',
      dateApplied: 'Jan 9, 2024',
      status: 'Approved',
    },
    {
      id: '#EA-2024-008',
      residentName: 'Ramon Torres',
      assistanceType: 'Medical Assistance',
      dateApplied: 'Jan 8, 2024',
      status: 'Rejected',
    },
  ]);

  const handleStatusChange = (id: string, newStatus: 'Approved' | 'Rejected') => {
    setApplications(applications.map(app => 
      app.id === id ? { ...app, status: newStatus } : app
    ));
  };

  const totalApplications = applications.length + 1242;
  const pendingApplications = applications.filter(a => a.status === 'Pending').length + 87;
  const approvedApplications = applications.filter(a => a.status === 'Approved').length + 1096;
  const rejectedApplications = applications.filter(a => a.status === 'Rejected').length + 59;

  const handleCardClick = (status: string) => {
    // Filter logic could be implemented here
    console.log('Filter by:', status);
  };

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    toast.info('Logging out...', {
      description: 'You have been successfully logged out',
    });
    setTimeout(() => {
      setIsLoggedIn(false);
      setShowLogoutModal(false);
      setActiveTab('dashboard');
    }, 500);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleTabChange = (tab: string) => {
    if (tab === 'logout') {
      handleLogout();
    } else {
      setActiveTab(tab);
    }
  };

  // Show login page if not logged in
  if (!isLoggedIn) {
    return <LoginPage onLogin={(selectedOfficeLevel) => {
      setOfficeLevel(selectedOfficeLevel);
      setIsLoggedIn(true);
    }} />;
  }

  // Check which system to display
  const isMswdo = officeLevel === 'MSWDO (Disbursement & Monitoring)';
  const isLguMswdo = officeLevel === 'LGU-MSWDO Staff (Management and Approval)';

  // If LGU-MSWDO, render their complete system
  if (isLguMswdo) {
    return <LguMswdoSystem onLogout={confirmLogout} />;
  }

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Toaster position="top-right" richColors />
      
      <Header officeLevel={officeLevel} onLogout={confirmLogout} />
      {isMswdo ? (
        <MswdoSidebar activeTab={activeTab} onTabChange={handleTabChange} onLogout={handleLogout} />
      ) : (
        <Sidebar activeTab={activeTab} onTabChange={handleTabChange} onLogout={handleLogout} />
      )}

      {/* Main Content */}
      <main className="pt-24 md:ml-64 p-4 md:p-6 lg:p-8">
        {isMswdo ? (
          // MSWDO System Pages
          <>
            {activeTab === 'dashboard' ? (
              <MswdoDashboard />
            ) : activeTab === 'beneficiary-list' ? (
              <BeneficiaryList />
            ) : activeTab === 'venue-queue' ? (
              <VenueQueue />
            ) : activeTab === 'disbursement' ? (
              <DisbursementRecords />
            ) : activeTab === 'qr-verification' ? (
              <QrVerification />
            ) : activeTab === 'audit-liquidation' ? (
              <AuditLiquidation />
            ) : activeTab === 'notifications' ? (
              <Notifications />
            ) : activeTab === 'settings' ? (
              <SettingsPage onLogout={handleLogout} />
            ) : (
              <div className="max-w-7xl mx-auto">
                <div className="bg-white rounded-xl border border-[#e5e7eb] shadow-sm p-12 text-center">
                  <h2 className="text-[#1f2937] text-2xl mb-4">
                    {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Page
                  </h2>
                  <p className="text-[#6b7280]">
                    This section is under development.
                  </p>
                </div>
              </div>
            )}
          </>
        ) : (
          // Barangay Staff System Pages
          <>
            {activeTab === 'dashboard' ? (
              <div className="max-w-7xl mx-auto space-y-6 mt-16">
                {/* Page Header */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-[#1f2937] text-2xl">Barangay E-Ayuda Dashboard</h1>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full border border-blue-200">
                      {officeLevel}
                    </span>
                  </div>
                  <p className="text-[#4b5563]">Overview of assistance statistics and recent applications</p>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                  <SummaryCard
                    title="Total Applications"
                    count={totalApplications}
                    icon={FileText}
                    color="text-blue-100"
                    bgColor="bg-[#3b82f6]"
                    iconBgColor="bg-white/20"
                    delay={0}
                    onClick={() => handleCardClick('all')}
                  />
                  <SummaryCard
                    title="Pending Applications"
                    count={pendingApplications}
                    icon={Clock}
                    color="text-orange-100"
                    bgColor="bg-[#f97316]"
                    iconBgColor="bg-white/20"
                    delay={0.1}
                    onClick={() => handleCardClick('pending')}
                  />
                  <SummaryCard
                    title="Approved Applications"
                    count={approvedApplications}
                    icon={CheckCircle}
                    color="text-green-100"
                    bgColor="bg-[#22c55e]"
                    iconBgColor="bg-white/20"
                    delay={0.2}
                    onClick={() => handleCardClick('approved')}
                  />
                  <SummaryCard
                    title="Rejected Applications"
                    count={rejectedApplications}
                    icon={XCircle}
                    color="text-red-100"
                    bgColor="bg-[#ef4444]"
                    iconBgColor="bg-white/20"
                    delay={0.3}
                    onClick={() => handleCardClick('rejected')}
                  />
                </div>

                {/* Recent Applications Table */}
                <ApplicationsTable
                  applications={applications}
                  onRowClick={setSelectedApplication}
                />
              </div>
            ) : activeTab === 'applications' ? (
              <ApplicationsPage
                applications={applications}
                onApplicationClick={setSelectedApplication}
              />
            ) : activeTab === 'beneficiaries' ? (
              <BeneficiariesPage />
            ) : activeTab === 'reports' ? (
              <ReportsPage />
            ) : activeTab === 'settings' ? (
              <SettingsPage />
            ) : (
              <div className="max-w-7xl mx-auto">
                <div className="bg-white rounded-xl border border-[#e5e7eb] shadow-sm p-12 text-center">
                  <h2 className="text-[#1f2937] text-2xl mb-4">
                    {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Page
                  </h2>
                  <p className="text-[#6b7280]">
                    This section is under development. Switch back to Dashboard to see the interactive features.
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Application Detail Modal */}
      <ApplicationDetailModal
        application={selectedApplication}
        isOpen={!!selectedApplication}
        onClose={() => setSelectedApplication(null)}
        onStatusChange={handleStatusChange}
      />

      {/* Logout Confirmation Modal */}
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={confirmLogout}
      />
    </div>
  );
}
