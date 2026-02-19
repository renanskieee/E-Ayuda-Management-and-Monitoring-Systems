import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, User, Calendar, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Application {
  id: string;
  residentName: string;
  assistanceType: string;
  dateApplied: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  address?: string;
  contactNumber?: string;
  reason?: string;
  documents?: string[];
}

interface ApplicationDetailModalProps {
  application: Application | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange: (id: string, status: 'Approved' | 'Rejected') => void;
}

export function ApplicationDetailModal({
  application,
  isOpen,
  onClose,
  onStatusChange,
}: ApplicationDetailModalProps) {
  if (!application) return null;

  const handleApprove = () => {
    onStatusChange(application.id, 'Approved');
    toast.success('Application approved successfully!', {
      description: `${application.residentName}'s application has been approved.`,
    });
    onClose();
  };

  const handleReject = () => {
    if (confirm('Are you sure you want to reject this application?')) {
      onStatusChange(application.id, 'Rejected');
      toast.error('Application rejected', {
        description: `${application.residentName}'s application has been rejected.`,
      });
      onClose();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-[#ffedd5] text-[#9a3412]';
      case 'Approved':
        return 'bg-[#dcfce7] text-[#166534]';
      case 'Rejected':
        return 'bg-[#fee2e2] text-[#991b1b]';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white rounded-xl shadow-2xl z-50 max-h-[90vh] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#e5e7eb]">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-[#3b82f6]" />
                <h2 className="text-[#111827] text-xl">Application Details</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-[#f3f4f6] rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#6b7280]" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
              {/* Application ID and Status */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-sm text-[#6b7280]">Application ID</p>
                  <p className="text-[#111827]">{application.id}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(application.status)}`}>
                  {application.status}
                </span>
              </div>

              {/* Resident Information */}
              <div className="bg-[#f9fafb] rounded-lg p-4 mb-6">
                <h3 className="text-[#111827] mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-[#3b82f6]" />
                  Resident Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-[#6b7280]">Name</p>
                    <p className="text-[#111827]">{application.residentName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6b7280]">Contact Number</p>
                    <p className="text-[#111827]">{application.contactNumber || '+63 912 345 6789'}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-sm text-[#6b7280]">Address</p>
                    <p className="text-[#111827]">{application.address || 'Brgy. Sample, City, Province'}</p>
                  </div>
                </div>
              </div>

              {/* Application Details */}
              <div className="mb-6">
                <h3 className="text-[#111827] mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#3b82f6]" />
                  Application Details
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-[#6b7280]">Assistance Type</p>
                    <p className="text-[#111827]">{application.assistanceType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6b7280]">Date Applied</p>
                    <p className="text-[#111827] flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#6b7280]" />
                      {application.dateApplied}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6b7280]">Reason for Assistance</p>
                    <p className="text-[#111827]">
                      {application.reason || 'Financial hardship due to medical expenses and loss of income.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div className="mb-6">
                <h3 className="text-[#111827] mb-4">Submitted Documents</h3>
                <div className="space-y-2">
                  {['Valid ID', 'Barangay Certificate', 'Proof of Residency'].map((doc, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-3 bg-[#f9fafb] rounded-lg hover:bg-[#f3f4f6] transition-colors cursor-pointer"
                    >
                      <FileText className="w-4 h-4 text-[#3b82f6]" />
                      <span className="text-sm text-[#111827]">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-[#e5e7eb] bg-[#f9fafb]">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="px-6 py-2 bg-[#1e3c72] text-white rounded-lg hover:bg-[#152d5a] transition-colors"
              >
                Close
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}