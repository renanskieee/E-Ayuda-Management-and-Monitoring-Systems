import { useState } from 'react';
import { Toaster, toast } from 'sonner@2.0.3';
import { LguMswdoHeader } from './LguMswdoHeader';
import { LguMswdoSidebar } from './LguMswdoSidebar';
import { LguMswdoDashboard } from './LguMswdoDashboard';
import { ReceivedLists } from './ReceivedLists';
import { ValidationCenter } from './ValidationCenter';
import { FeedbackReturned } from './FeedbackReturned';
import { ApprovalScheduling } from './ApprovalScheduling';
import { PayoutSchedules } from './PayoutSchedules';
import { Settings } from './Settings';
import { LogoutModal } from '../LogoutModal';

interface Applicant {
  id: string;
  name: string;
  assistanceType: string;
  dateApplied: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  address?: string;
  contactNumber?: string;
  email?: string;
  age?: number;
  documents?: { id: number; name: string; verified: boolean; url?: string }[];
  photos?: string[];
  rejectionReason?: string;
  listId?: string;
  barangay?: string;
}

interface ImportedList {
  id: string;
  barangay: string;
  totalApplicants: number;
  dateSubmitted: string;
  dateImported: string;
  applicants: Applicant[];
  validatedCount: number;
}

interface RejectedApplicant extends Applicant {
  listId: string;
  barangay: string;
  dateRejected: string;
}

interface ScheduledApplicant extends Applicant {
  listId: string;
  barangay: string;
  schedule: {
    date: string;
    time: string;
    venue: string;
    notes?: string;
  };
  dateScheduled: string;
}

interface LguMswdoSystemProps {
  onLogout: () => void;
}

export function LguMswdoSystem({ onLogout }: LguMswdoSystemProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [importedLists, setImportedLists] = useState<ImportedList[]>([]);
  const [rejectedApplicants, setRejectedApplicants] = useState<RejectedApplicant[]>([]);
  const [scheduledApplicants, setScheduledApplicants] = useState<ScheduledApplicant[]>([]);

  const handleImportList = (listId: string, barangay: string, totalApplicants: number, dateSubmitted: string) => {
    // Generate mock applicants for the imported list with photos and details
    const mockApplicants: Applicant[] = Array.from({ length: totalApplicants }, (_, i) => ({
      id: `APP-${listId}-${String(i + 1).padStart(3, '0')}`,
      name: `${['Juan', 'Maria', 'Jose', 'Ana', 'Pedro', 'Carmen', 'Luis', 'Sofia'][i % 8]} ${['Dela Cruz', 'Santos', 'Reyes', 'Garcia', 'Lopez', 'Martinez', 'Torres', 'Ramos'][Math.floor(i / 8) % 8]}`,
      assistanceType: ['Educational Assistance', 'Medical Assistance', 'Food Assistance', 'Burial Assistance'][i % 4],
      dateApplied: dateSubmitted,
      status: 'Pending',
      address: `${100 + i} ${['Main St', 'Oak Ave', 'Maple Dr', 'Pine Rd'][i % 4]}, ${barangay}`,
      contactNumber: `+63 ${900 + (i % 100)}-${1000 + (i % 9000)}-${1000 + (i % 9000)}`,
      email: `applicant${i + 1}@email.com`,
      age: 25 + (i % 40),
      photos: [
        'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&h=300&fit=crop'
      ],
      documents: [
        { id: 1, name: 'Valid ID', verified: true },
        { id: 2, name: 'Proof of Residence', verified: true },
        { id: 3, name: 'Application Form', verified: true },
      ],
      listId,
      barangay
    }));

    const newList: ImportedList = {
      id: listId,
      barangay,
      totalApplicants,
      dateSubmitted,
      dateImported: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      applicants: mockApplicants,
      validatedCount: 0,
    };

    setImportedLists(prev => [...prev, newList]);
    toast.success('List imported successfully!', {
      description: `${barangay} list has been imported to Validation Center`,
    });
    
    // Switch to validation center tab
    setActiveTab('validation-center');
  };

  const handleValidateApplicant = (listId: string, applicantId: string, status: 'Approved' | 'Rejected', rejectionReason?: string) => {
    setImportedLists(prev => prev.map(list => {
      if (list.id === listId) {
        const updatedApplicants = list.applicants.map(app => {
          if (app.id === applicantId) {
            // If rejecting, also add to rejected applicants list
            if (status === 'Rejected' && rejectionReason) {
              const rejectedApp: RejectedApplicant = {
                ...app,
                status: 'Rejected',
                rejectionReason,
                listId,
                barangay: list.barangay,
                dateRejected: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
              };
              setRejectedApplicants(prev => [...prev, rejectedApp]);
            }
            return { ...app, status, rejectionReason };
          }
          return app;
        });
        const validatedCount = updatedApplicants.filter(app => app.status !== 'Pending').length;
        return { ...list, applicants: updatedApplicants, validatedCount };
      }
      return list;
    }));
  };

  const handleMarkAsReady = (applicantId: string, schedule: { date: string; time: string; venue: string; notes?: string }) => {
    // Find the applicant across all lists
    let foundApplicant: Applicant | null = null;
    let foundList: ImportedList | null = null;

    for (const list of importedLists) {
      const applicant = list.applicants.find(app => app.id === applicantId && app.status === 'Approved');
      if (applicant) {
        foundApplicant = applicant;
        foundList = list;
        break;
      }
    }

    if (foundApplicant && foundList) {
      const scheduledApp: ScheduledApplicant = {
        ...foundApplicant,
        listId: foundList.id,
        barangay: foundList.barangay,
        schedule,
        dateScheduled: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };

      setScheduledApplicants(prev => [...prev, scheduledApp]);

      // Remove from approved list (optional - or mark as scheduled)
      setImportedLists(prev => prev.map(list => {
        if (list.id === foundList!.id) {
          return {
            ...list,
            applicants: list.applicants.filter(app => app.id !== applicantId)
          };
        }
        return list;
      }));
    }
  };

  const handleForwardToMSWDO = (listId: string) => {
    // This would normally update the payout list status
    // For now, it's handled within PayoutSchedules component
    console.log('Forwarding list to MSWDO:', listId);
  };

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    toast.info('Logging out...', {
      description: 'You have been successfully logged out',
    });
    setTimeout(() => {
      setShowLogoutModal(false);
      onLogout();
    }, 500);
  };

  const handleTabChange = (tab: string) => {
    if (tab === 'logout') {
      handleLogout();
    } else {
      setActiveTab(tab);
    }
  };

  // Get approved applicants that are ready for scheduling
  const approvedApplicants = importedLists.flatMap(list =>
    list.applicants
      .filter(app => app.status === 'Approved')
      .map(app => ({
        ...app,
        listId: list.id,
        barangay: list.barangay
      }))
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <LguMswdoDashboard />;
      case 'received-lists':
        return <ReceivedLists onImportList={handleImportList} />;
      case 'validation-center':
        return <ValidationCenter importedLists={importedLists} onValidateApplicant={handleValidateApplicant} />;
      case 'feedback-returned':
        return <FeedbackReturned rejectedApplicants={rejectedApplicants} />;
      case 'approval-scheduling':
        return <ApprovalScheduling approvedApplicants={approvedApplicants} onMarkAsReady={handleMarkAsReady} />;
      case 'payout-schedules':
        return <PayoutSchedules scheduledApplicants={scheduledApplicants} onForwardToMSWDO={handleForwardToMSWDO} />;
      case 'settings':
        return <Settings />;
      default:
        return <LguMswdoDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f9fafb]">
      <Toaster position="top-right" richColors />
      <LguMswdoHeader onLogout={handleLogout} />
      <LguMswdoSidebar activeTab={activeTab} onTabChange={handleTabChange} />
      {renderContent()}
      
      {/* Logout Confirmation Modal */}
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={confirmLogout}
      />
    </div>
  );
}
