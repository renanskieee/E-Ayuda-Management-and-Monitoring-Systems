import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Calendar, Download, Send, Clock, CheckCircle, X, Package } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Applicant {
  id: string;
  name: string;
  assistanceType: string;
  dateApplied: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  listId: string;
  barangay: string;
}

interface ApprovalSchedulingProps {
  approvedApplicants: Applicant[];
  onMarkAsReady: (applicantId: string, schedule: ScheduleDetails) => void;
}

interface ScheduleDetails {
  date: string;
  time: string;
  venue: string;
  notes?: string;
}

export function ApprovalScheduling({ approvedApplicants, onMarkAsReady }: ApprovalSchedulingProps) {
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');
  const [venue, setVenue] = useState('Municipal Covered Court');
  const [notes, setNotes] = useState('');

  const handleReadyClick = (applicant: Applicant) => {
    setSelectedApplicant(applicant);
    setShowScheduleModal(true);
    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setScheduleDate(tomorrow.toISOString().split('T')[0]);
    setScheduleTime('9:00 AM - 5:00 PM');
  };

  const handleConfirmSchedule = () => {
    if (!selectedApplicant) return;

    if (!scheduleDate || !scheduleTime || !venue) {
      toast.error('Please fill in all schedule details');
      return;
    }

    const schedule: ScheduleDetails = {
      date: scheduleDate,
      time: scheduleTime,
      venue,
      notes,
    };

    onMarkAsReady(selectedApplicant.id, schedule);
    toast.success('Applicant marked as ready for payout!', {
      description: 'Schedule has been created and applicant moved to Payout Schedules',
    });

    // Reset
    setShowScheduleModal(false);
    setSelectedApplicant(null);
    setScheduleDate('');
    setScheduleTime('');
    setNotes('');
  };

  const handleCancelSchedule = () => {
    setShowScheduleModal(false);
    setSelectedApplicant(null);
    setScheduleDate('');
    setScheduleTime('');
    setNotes('');
  };

  // Group by assistance type
  const groupedApplicants = approvedApplicants.reduce((acc, applicant) => {
    const type = applicant.assistanceType;
    if (!acc[type]) {
      acc[type] = [];
    }
    acc[type].push(applicant);
    return acc;
  }, {} as Record<string, Applicant[]>);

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
              Approval & Payout Scheduling
            </h1>
            <p 
              className="text-[#4b5563]"
              style={{ 
                fontFamily: 'Poppins',
                fontSize: '16px',
                lineHeight: '24px'
              }}
            >
              Review approved applicants and mark them ready for payout scheduling
            </p>
          </div>

          {/* Summary Stats */}
          {approvedApplicants.length > 0 && (
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-green-900" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Total Approved
                  </span>
                </div>
                <p className="text-2xl text-green-900" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                  {approvedApplicants.length}
                </p>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-blue-900" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Assistance Types
                  </span>
                </div>
                <p className="text-2xl text-blue-900" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                  {Object.keys(groupedApplicants).length}
                </p>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  <span className="text-sm text-purple-900" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Ready for Scheduling
                  </span>
                </div>
                <p className="text-2xl text-purple-900" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                  {approvedApplicants.length}
                </p>
              </div>
            </div>
          )}

          {/* Grouped Applicants by Assistance Type */}
          {approvedApplicants.length > 0 ? (
            <div className="space-y-6">
              {Object.entries(groupedApplicants).map(([assistanceType, applicants]) => (
                <div key={assistanceType}>
                  {/* Group Header with Mark Ready Button */}
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
                    <h2 
                      className="text-[#1f2937]"
                      style={{ 
                        fontFamily: 'Poppins', 
                        fontWeight: 600,
                        fontSize: '18px',
                        lineHeight: '28px'
                      }}
                    >
                      {assistanceType} ({applicants.length} applicants)
                    </h2>
                    
                    {/* Mark Ready Button for Entire Batch */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        // Mark entire batch as ready
                        applicants.forEach(applicant => handleReadyClick(applicant));
                        toast.success(`${assistanceType} batch marked ready!`, {
                          description: `${applicants.length} applicants ready for payout scheduling`,
                        });
                      }}
                      className="bg-gradient-to-r from-[#1e3c72] to-[#2952a3] text-white px-6 py-2.5 rounded-lg text-sm flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
                      style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                    >
                      <Calendar className="w-4 h-4" />
                      Mark Batch Ready ({applicants.length})
                    </motion.button>
                  </div>

                  <div className="border border-[#e5e7eb] rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-[#f3f4f6] border-b border-[#e5e7eb]">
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
                            Date Applied
                          </th>
                          <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {applicants.map((applicant, index) => (
                          <motion.tr
                            key={applicant.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.03 }}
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
                              {applicant.dateApplied}
                            </td>
                            <td className="px-4 py-3">
                              <span className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-700 border border-green-200" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                                Approved
                              </span>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Package className="w-20 h-20 mx-auto mb-4 text-gray-300" />
              <p className="text-[#6b7280] mb-2" style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '18px' }}>
                No Approved Applicants
              </p>
              <p className="text-[#9ca3af] text-sm" style={{ fontFamily: 'Poppins' }}>
                Approved applicants from the Validation Center will appear here
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Schedule Creation Modal */}
      <AnimatePresence>
        {showScheduleModal && selectedApplicant && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70]"
              onClick={handleCancelSchedule}
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.2 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg z-[71]"
            >
              <div className="bg-white rounded-xl shadow-2xl">
                {/* Header */}
                <div className="p-6 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                          Create Payout Schedule
                        </h3>
                        <p className="text-xs text-blue-100">{selectedApplicant.name}</p>
                      </div>
                    </div>
                    <button
                      onClick={handleCancelSchedule}
                      className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <p className="text-sm text-blue-900 mb-1" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Assistance Type
                    </p>
                    <p className="text-blue-900" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                      {selectedApplicant.assistanceType}
                    </p>
                  </div>

                  <div>
                    <label className="block text-[#374151] text-sm mb-2" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Payout Date
                    </label>
                    <input
                      type="date"
                      value={scheduleDate}
                      onChange={(e) => setScheduleDate(e.target.value)}
                      className="w-full border border-[#d1d5db] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      style={{ fontFamily: 'Poppins' }}
                    />
                  </div>

                  <div>
                    <label className="block text-[#374151] text-sm mb-2" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Time
                    </label>
                    <input
                      type="text"
                      value={scheduleTime}
                      onChange={(e) => setScheduleTime(e.target.value)}
                      placeholder="e.g., 9:00 AM - 5:00 PM"
                      className="w-full border border-[#d1d5db] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      style={{ fontFamily: 'Poppins' }}
                    />
                  </div>

                  <div>
                    <label className="block text-[#374151] text-sm mb-2" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Venue
                    </label>
                    <input
                      type="text"
                      value={venue}
                      onChange={(e) => setVenue(e.target.value)}
                      className="w-full border border-[#d1d5db] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      style={{ fontFamily: 'Poppins' }}
                    />
                  </div>

                  <div>
                    <label className="block text-[#374151] text-sm mb-2" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Add any special instructions or notes..."
                      className="w-full border border-[#d1d5db] rounded-lg px-4 py-2 text-sm resize-none h-20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      style={{ fontFamily: 'Poppins' }}
                    />
                  </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-200 bg-gray-50 flex gap-3 justify-end">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCancelSchedule}
                    className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                    style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleConfirmSchedule}
                    className="px-6 py-2 bg-[#1e3c72] text-white rounded-lg hover:bg-[#2a5298] transition-colors flex items-center gap-2"
                    style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                  >
                    <CheckCircle className="w-4 h-4" />
                    Confirm Schedule
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}