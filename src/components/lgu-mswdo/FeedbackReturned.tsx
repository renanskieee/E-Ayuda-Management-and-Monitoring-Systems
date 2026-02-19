import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { AlertCircle, XCircle, ArrowLeft, Package, X, MapPin, Phone, Mail, FileText, CheckCircle, Image as ImageIcon, Bell } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface RejectedApplicant {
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
  listId: string;
  barangay: string;
  dateRejected: string;
}

interface FeedbackReturnedProps {
  rejectedApplicants: RejectedApplicant[];
}

export function FeedbackReturned({ rejectedApplicants }: FeedbackReturnedProps) {
  const [selectedApplicant, setSelectedApplicant] = useState<RejectedApplicant | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [notifiedApplicants, setNotifiedApplicants] = useState<Set<string>>(new Set());

  const handleViewDetails = (applicant: RejectedApplicant) => {
    setSelectedApplicant(applicant);
    setShowDetailsModal(true);
  };

  const handleCloseDetails = () => {
    setShowDetailsModal(false);
    setSelectedApplicant(null);
  };

  const handleNotifyBarangay = (applicant: RejectedApplicant) => {
    // Add to notified set
    setNotifiedApplicants(prev => new Set(prev).add(applicant.id));
    
    toast.success('Barangay notified successfully!', {
      description: `${applicant.barangay} has been notified about the rejection`,
    });
  };

  return (
    <main className="ml-64 mt-20 p-6 min-h-screen bg-[#f9fafb]">
      <div className="max-w-[1172px]">
        <div className="bg-white rounded-lg shadow-[0px_4px_2px_0px_rgba(0,0,0,0.25)] p-6">
          {/* Header */}
          <div className="mb-6">
            <h1 
              className="text-[#1f2937] mb-2"
              style={{ 
                fontFamily: 'Poppins', 
                fontWeight: 700,
                fontSize: '24px',
                lineHeight: '32px'
              }}
            >
              Rejected Applications - Feedback to Barangays
            </h1>
            <p 
              className="text-[#4b5563]"
              style={{ 
                fontFamily: 'Poppins',
                fontSize: '16px',
                lineHeight: '24px'
              }}
            >
              Review rejected applications from validation and notify barangays with feedback
            </p>
          </div>

          {/* Summary Stats */}
          {rejectedApplicants.length > 0 && (
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <XCircle className="w-5 h-5 text-red-600" />
                  <span className="text-sm text-red-900" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Total Rejected
                  </span>
                </div>
                <p className="text-2xl text-red-900" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                  {rejectedApplicants.length}
                </p>
              </div>
              
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                  <span className="text-sm text-orange-900" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Barangays Affected
                  </span>
                </div>
                <p className="text-2xl text-orange-900" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                  {new Set(rejectedApplicants.map(app => app.barangay)).size}
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-blue-900" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Lists Involved
                  </span>
                </div>
                <p className="text-2xl text-blue-900" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                  {new Set(rejectedApplicants.map(app => app.listId)).size}
                </p>
              </div>
            </div>
          )}

          {/* Main Content Area */}
          <div className="border border-black/50 rounded-lg overflow-hidden">
            {rejectedApplicants.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[400px] text-center">
                <Package className="w-20 h-20 text-gray-300 mb-4" />
                <p className="text-[#6b7280] mb-2" style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '18px' }}>
                  No Rejected Applications
                </p>
                <p className="text-[#9ca3af] text-sm" style={{ fontFamily: 'Poppins' }}>
                  Rejected applications from the Validation Center will appear here
                </p>
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-[#f3f4f6]">
                  <tr>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Application ID
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Applicant Name
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Barangay
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Assistance Type
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Date Rejected
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Rejection Reason
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rejectedApplicants.map((applicant, index) => (
                    <motion.tr
                      key={applicant.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-t border-[#e5e7eb] hover:bg-gray-50"
                    >
                      <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                        <span className="font-semibold">{applicant.id}</span>
                      </td>
                      <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                        {applicant.name}
                      </td>
                      <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                        {applicant.barangay}
                      </td>
                      <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                        {applicant.assistanceType}
                      </td>
                      <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                        {applicant.dateRejected}
                      </td>
                      <td className="px-4 py-3">
                        <div className="max-w-xs">
                          <div className="bg-red-50 border border-red-200 rounded px-3 py-2">
                            <p className="text-red-900 text-xs" style={{ fontFamily: 'Poppins' }}>
                              {applicant.rejectionReason}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleViewDetails(applicant)}
                            className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg text-xs border border-blue-200"
                            style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                          >
                            View Details
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleNotifyBarangay(applicant)}
                            className={`px-3 py-1.5 rounded-lg text-xs flex items-center gap-1 ${
                              notifiedApplicants.has(applicant.id)
                                ? 'bg-green-50 text-green-700 border border-green-200'
                                : 'bg-[#1e3c72] text-white'
                            }`}
                            style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                          >
                            <Bell className="w-3 h-3" />
                            {notifiedApplicants.has(applicant.id) ? 'Notified' : 'Notify Barangay'}
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Info Message */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-[#1e3c72] shrink-0 mt-0.5" />
              <div>
                <p className="text-[#1e3c72]" style={{ fontFamily: 'Poppins', fontSize: '14px' }}>
                  <strong>Notification System:</strong> Barangay staff are automatically notified when applications are rejected during validation. The rejection reason is sent back to the barangay for corrective action. You can manually resend notifications using the "Notify Barangay" button.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Applicant Details Modal */}
      <AnimatePresence>
        {showDetailsModal && selectedApplicant && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70]"
              onClick={handleCloseDetails}
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.2 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl max-h-[90vh] z-[71] overflow-hidden"
            >
              <div className="bg-white rounded-xl shadow-2xl">
                {/* Header */}
                <div className="p-6 bg-gradient-to-r from-red-600 to-orange-600 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                        Rejected Application Details
                      </h3>
                      <p className="text-sm text-red-100">Review rejection information and feedback</p>
                    </div>
                    <button
                      onClick={handleCloseDetails}
                      className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 max-h-[calc(90vh-240px)] overflow-y-auto">
                  {/* Rejection Banner */}
                  <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <XCircle className="w-6 h-6 text-red-600 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="text-red-900 mb-2" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                          Application Rejected
                        </h4>
                        <p className="text-sm text-red-800 mb-2" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                          Rejection Reason:
                        </p>
                        <p className="text-red-900" style={{ fontFamily: 'Poppins' }}>
                          {selectedApplicant.rejectionReason}
                        </p>
                        <p className="text-xs text-red-700 mt-2" style={{ fontFamily: 'Poppins' }}>
                          Rejected on: {selectedApplicant.dateRejected}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Personal Information */}
                  <div className="mb-6">
                    <h4 className="text-lg mb-4 text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                      Personal Information
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-sm text-gray-500" style={{ fontFamily: 'Poppins' }}>Application ID</p>
                        <p className="text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>{selectedApplicant.id}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-gray-500" style={{ fontFamily: 'Poppins' }}>Full Name</p>
                        <p className="text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>{selectedApplicant.name}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-gray-500" style={{ fontFamily: 'Poppins' }}>Age</p>
                        <p className="text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>{selectedApplicant.age || 'N/A'} years old</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-gray-500" style={{ fontFamily: 'Poppins' }}>Barangay</p>
                        <p className="text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>{selectedApplicant.barangay}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-gray-500" style={{ fontFamily: 'Poppins' }}>Date Applied</p>
                        <p className="text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>{selectedApplicant.dateApplied}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-gray-500" style={{ fontFamily: 'Poppins' }}>List ID</p>
                        <p className="text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>{selectedApplicant.listId}</p>
                      </div>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="mb-6">
                    <h4 className="text-lg mb-4 text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                      Contact Information
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm text-gray-500" style={{ fontFamily: 'Poppins' }}>Address</p>
                          <p className="text-[#1f2937]" style={{ fontFamily: 'Poppins' }}>{selectedApplicant.address || 'Not provided'}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm text-gray-500" style={{ fontFamily: 'Poppins' }}>Contact Number</p>
                          <p className="text-[#1f2937]" style={{ fontFamily: 'Poppins' }}>{selectedApplicant.contactNumber || 'Not provided'}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm text-gray-500" style={{ fontFamily: 'Poppins' }}>Email</p>
                          <p className="text-[#1f2937]" style={{ fontFamily: 'Poppins' }}>{selectedApplicant.email || 'Not provided'}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Assistance Details */}
                  <div className="mb-6">
                    <h4 className="text-lg mb-4 text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                      Assistance Details
                    </h4>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm text-blue-900 mb-2" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>Type of Assistance</p>
                      <p className="text-lg text-blue-900" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                        {selectedApplicant.assistanceType}
                      </p>
                    </div>
                  </div>

                  {/* Attached Photos */}
                  {selectedApplicant.photos && selectedApplicant.photos.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-lg mb-4 text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                        Attached Documents & Photos
                      </h4>
                      <div className="grid grid-cols-3 gap-4">
                        {selectedApplicant.photos.map((photo, index) => (
                          <div key={index} className="relative group">
                            <img 
                              src={photo} 
                              alt={`Document ${index + 1}`}
                              className="w-full h-32 object-cover rounded-lg border border-gray-200"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                              <ImageIcon className="w-8 h-8 text-white" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Documents List */}
                  {selectedApplicant.documents && selectedApplicant.documents.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-lg mb-4 text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                        Submitted Documents
                      </h4>
                      <div className="space-y-2">
                        {selectedApplicant.documents.map((doc) => (
                          <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex items-center gap-3">
                              <FileText className="w-5 h-5 text-blue-600" />
                              <span className="text-sm" style={{ fontFamily: 'Poppins' }}>{doc.name}</span>
                            </div>
                            {doc.verified ? (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            ) : (
                              <AlertCircle className="w-5 h-5 text-yellow-600" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-[#e5e7eb] bg-gray-50 flex justify-between items-center">
                  <div className="text-sm text-gray-600" style={{ fontFamily: 'Poppins' }}>
                    This application was rejected and feedback sent to {selectedApplicant.barangay}
                  </div>
                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        handleNotifyBarangay(selectedApplicant);
                        handleCloseDetails();
                      }}
                      className="px-6 py-2 bg-[#1e3c72] text-white rounded-lg hover:bg-[#2a5298] transition-colors flex items-center gap-2"
                      style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                    >
                      <Bell className="w-4 h-4" />
                      Notify Barangay
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleCloseDetails}
                      className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                      style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                    >
                      Close
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
