import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Calendar, Send, Package, Eye, EyeOff, CheckCircle, DollarSign, Clock, MapPin, Users, X } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ScheduledApplicant {
  id: string;
  name: string;
  assistanceType: string;
  dateApplied: string;
  barangay: string;
  listId: string;
  schedule: {
    date: string;
    time: string;
    venue: string;
    notes?: string;
  };
  dateScheduled: string;
}

interface PayoutList {
  id: string;
  assistanceType: string;
  totalApplicants: number;
  scheduleDate: string;
  scheduleTime: string;
  venue: string;
  dateCreated: string;
  forwardedToMSWDO: boolean;
  mswdoReceived: boolean;
  mswdoOpened: boolean;
  receivedDate?: string;
  openedDate?: string;
  applicants: ScheduledApplicant[];
}

interface ListStatus {
  forwardedToMSWDO: boolean;
  mswdoReceived: boolean;
  mswdoOpened: boolean;
  forwardedDate?: string;
  receivedDate?: string;
  openedDate?: string;
}

interface PayoutSchedulesProps {
  scheduledApplicants: ScheduledApplicant[];
  onForwardToMSWDO: (listId: string) => void;
}

export function PayoutSchedules({ scheduledApplicants, onForwardToMSWDO }: PayoutSchedulesProps) {
  const [listStatuses, setListStatuses] = useState<Map<string, ListStatus>>(new Map());
  const [selectedList, setSelectedList] = useState<PayoutList | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Group scheduled applicants into payout lists by assistance type and schedule
  const groupedLists: PayoutList[] = scheduledApplicants.reduce((acc, applicant) => {
    const key = `${applicant.assistanceType}-${applicant.schedule.date}-${applicant.schedule.venue}`;
    let list = acc.find(l => 
      l.assistanceType === applicant.assistanceType &&
      l.scheduleDate === applicant.schedule.date &&
      l.venue === applicant.schedule.venue
    );

    if (!list) {
      const listId = `PL-${applicant.assistanceType.replace(/\s+/g, '-')}-${new Date(applicant.schedule.date).getTime()}`;
      const status = listStatuses.get(listId) || {
        forwardedToMSWDO: false,
        mswdoReceived: false,
        mswdoOpened: false,
      };

      list = {
        id: listId,
        assistanceType: applicant.assistanceType,
        totalApplicants: 0,
        scheduleDate: applicant.schedule.date,
        scheduleTime: applicant.schedule.time,
        venue: applicant.schedule.venue,
        dateCreated: applicant.dateScheduled,
        forwardedToMSWDO: status.forwardedToMSWDO,
        mswdoReceived: status.mswdoReceived,
        mswdoOpened: status.mswdoOpened,
        receivedDate: status.receivedDate,
        openedDate: status.openedDate,
        applicants: [],
      };
      acc.push(list);
    }

    list.applicants.push(applicant);
    list.totalApplicants = list.applicants.length;
    
    return acc;
  }, [] as PayoutList[]);

  // Update selectedList when statuses change
  useEffect(() => {
    if (selectedList) {
      const updatedList = groupedLists.find(l => l.id === selectedList.id);
      if (updatedList) {
        setSelectedList(updatedList);
      }
    }
  }, [listStatuses]);

  const handleForward = (list: PayoutList) => {
    const now = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    
    // Update state to mark as forwarded
    setListStatuses(prev => {
      const newMap = new Map(prev);
      newMap.set(list.id, {
        forwardedToMSWDO: true,
        mswdoReceived: false,
        mswdoOpened: false,
        forwardedDate: now,
      });
      return newMap;
    });

    onForwardToMSWDO(list.id);
    
    toast.success('List forwarded to MSWDO!', {
      description: `${list.assistanceType} payout list has been sent`,
    });

    // Simulate MSWDO receiving after 2 seconds
    setTimeout(() => {
      simulateMSWDOReceive(list.id);
    }, 2000);
  };

  const simulateMSWDOReceive = (listId: string) => {
    const now = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    
    setListStatuses(prev => {
      const newMap = new Map(prev);
      const current = newMap.get(listId);
      if (current) {
        newMap.set(listId, {
          ...current,
          mswdoReceived: true,
          receivedDate: now,
        });
      }
      return newMap;
    });

    toast.info('MSWDO received the list', {
      description: 'The payout list has been received by MSWDO',
    });

    // Simulate opening after another 3 seconds
    setTimeout(() => {
      simulateMSWDOOpen(listId);
    }, 3000);
  };

  const simulateMSWDOOpen = (listId: string) => {
    const now = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    
    setListStatuses(prev => {
      const newMap = new Map(prev);
      const current = newMap.get(listId);
      if (current) {
        newMap.set(listId, {
          ...current,
          mswdoOpened: true,
          openedDate: now,
        });
      }
      return newMap;
    });

    toast.success('MSWDO opened the list', {
      description: 'The payout list has been viewed by MSWDO staff',
    });
  };

  const handleViewDetails = (list: PayoutList) => {
    setSelectedList(list);
    setShowDetailsModal(true);
  };

  const handleCloseDetails = () => {
    setShowDetailsModal(false);
    setSelectedList(null);
  };

  const getStatusIcon = (list: PayoutList) => {
    if (!list.forwardedToMSWDO) {
      return <Clock className="w-4 h-4 text-gray-400" />;
    }
    if (list.mswdoOpened) {
      return <CheckCircle className="w-4 h-4 text-green-600" />;
    }
    if (list.mswdoReceived) {
      return <Eye className="w-4 h-4 text-blue-600" />;
    }
    return <Send className="w-4 h-4 text-orange-600" />;
  };

  const getStatusText = (list: PayoutList) => {
    if (!list.forwardedToMSWDO) {
      return 'Not Sent';
    }
    if (list.mswdoOpened) {
      return 'Opened by MSWDO';
    }
    if (list.mswdoReceived) {
      return 'Received by MSWDO';
    }
    return 'Sent to MSWDO';
  };

  const getStatusColor = (list: PayoutList) => {
    if (!list.forwardedToMSWDO) {
      return 'bg-gray-100 text-gray-700 border-gray-200';
    }
    if (list.mswdoOpened) {
      return 'bg-green-100 text-green-700 border-green-200';
    }
    if (list.mswdoReceived) {
      return 'bg-blue-100 text-blue-700 border-blue-200';
    }
    return 'bg-orange-100 text-orange-700 border-orange-200';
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
              Payout Schedules
            </h1>
            <p 
              className="text-[#4b5563]"
              style={{ 
                fontFamily: 'Poppins',
                fontSize: '16px',
                lineHeight: '24px'
              }}
            >
              Manage scheduled payout lists and forward them to MSWDO for disbursement
            </p>
          </div>

          {/* Summary Stats */}
          {groupedLists.length > 0 && (
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-blue-900" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Total Lists
                  </span>
                </div>
                <p className="text-2xl text-blue-900" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                  {groupedLists.length}
                </p>
              </div>
              
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  <span className="text-sm text-purple-900" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Total Beneficiaries
                  </span>
                </div>
                <p className="text-2xl text-purple-900" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                  {groupedLists.reduce((sum, list) => sum + list.totalApplicants, 0)}
                </p>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Send className="w-5 h-5 text-orange-600" />
                  <span className="text-sm text-orange-900" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Forwarded
                  </span>
                </div>
                <p className="text-2xl text-orange-900" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                  {groupedLists.filter(l => l.forwardedToMSWDO).length}
                </p>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-green-900" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Opened by MSWDO
                  </span>
                </div>
                <p className="text-2xl text-green-900" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                  {groupedLists.filter(l => l.mswdoOpened).length}
                </p>
              </div>
            </div>
          )}

          {/* Payout Lists */}
          {groupedLists.length > 0 ? (
            <div className="border border-black/50 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-[#f3f4f6]">
                  <tr>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      List ID
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Assistance Type
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Beneficiaries
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Schedule
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Venue
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      MSWDO Status
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {groupedLists.map((list, index) => (
                    <motion.tr
                      key={list.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-t border-[#e5e7eb] hover:bg-gray-50"
                    >
                      <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                        <span className="font-semibold">{list.id}</span>
                      </td>
                      <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                        {list.assistanceType}
                      </td>
                      <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span className="font-semibold">{list.totalApplicants}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <div>
                            <div>{new Date(list.scheduleDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                            <div className="text-xs text-gray-500">{list.scheduleTime}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span>{list.venue}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(list)}
                          <span className={`px-3 py-1 rounded-full text-xs border ${getStatusColor(list)}`} style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            {getStatusText(list)}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleViewDetails(list)}
                            className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg text-xs border border-blue-200"
                            style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                          >
                            View Details
                          </motion.button>
                          {!list.forwardedToMSWDO && (
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleForward(list)}
                              className="bg-[#1e3c72] text-white px-3 py-1.5 rounded-lg text-xs flex items-center gap-1"
                              style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                            >
                              <Send className="w-3 h-3" />
                              Forward to MSWDO
                            </motion.button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-16">
              <Package className="w-20 h-20 mx-auto mb-4 text-gray-300" />
              <p className="text-[#6b7280] mb-2" style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '18px' }}>
                No Scheduled Payouts Yet
              </p>
              <p className="text-[#9ca3af] text-sm" style={{ fontFamily: 'Poppins' }}>
                Mark applicants as ready in Approval & Scheduling to create payout lists
              </p>
            </div>
          )}
        </div>
      </div>

      {/* List Details Modal */}
      <AnimatePresence>
        {showDetailsModal && selectedList && (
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
                <div className="p-6 bg-gradient-to-r from-[#1e3c72] to-[#2a5298] text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                        {selectedList.assistanceType} - Payout List
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-blue-100">
                        <span>{selectedList.id}</span>
                        <span>•</span>
                        <span>{selectedList.totalApplicants} Beneficiaries</span>
                      </div>
                    </div>
                    <button
                      onClick={handleCloseDetails}
                      className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Schedule Info */}
                  <div className="mt-4 grid grid-cols-3 gap-4">
                    <div className="bg-white/10 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar className="w-4 h-4" />
                        <span className="text-xs">Date</span>
                      </div>
                      <p className="text-sm font-semibold">
                        {new Date(selectedList.scheduleDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-4 h-4" />
                        <span className="text-xs">Time</span>
                      </div>
                      <p className="text-sm font-semibold">{selectedList.scheduleTime}</p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <MapPin className="w-4 h-4" />
                        <span className="text-xs">Venue</span>
                      </div>
                      <p className="text-sm font-semibold">{selectedList.venue}</p>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="mt-4 flex items-center gap-2">
                    {getStatusIcon(selectedList)}
                    <span className={`px-3 py-1 rounded-full text-xs border ${getStatusColor(selectedList)}`} style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      {getStatusText(selectedList)}
                    </span>
                    {selectedList.forwardedToMSWDO && selectedList.receivedDate && (
                      <span className="text-xs text-blue-100">
                        • Received: {selectedList.receivedDate}
                      </span>
                    )}
                    {selectedList.mswdoOpened && selectedList.openedDate && (
                      <span className="text-xs text-blue-100">
                        • Opened: {selectedList.openedDate}
                      </span>
                    )}
                  </div>
                </div>

                {/* Beneficiaries List */}
                <div className="p-6 max-h-[50vh] overflow-y-auto">
                  <h4 className="text-lg mb-4 text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                    Beneficiaries List
                  </h4>
                  <div className="border border-[#e5e7eb] rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-[#f9fafb] border-b border-[#e5e7eb]">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Application ID
                          </th>
                          <th className="px-4 py-3 text-left text-xs text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Name
                          </th>
                          <th className="px-4 py-3 text-left text-xs text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Barangay
                          </th>
                          <th className="px-4 py-3 text-left text-xs text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Date Applied
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedList.applicants.map((applicant, index) => (
                          <tr key={applicant.id} className="border-t border-[#e5e7eb] hover:bg-gray-50">
                            <td className="px-4 py-3 text-xs text-[#1f2937]" style={{ fontFamily: 'Poppins' }}>
                              {applicant.id}
                            </td>
                            <td className="px-4 py-3 text-xs text-[#1f2937]" style={{ fontFamily: 'Poppins' }}>
                              {applicant.name}
                            </td>
                            <td className="px-4 py-3 text-xs text-[#1f2937]" style={{ fontFamily: 'Poppins' }}>
                              {applicant.barangay}
                            </td>
                            <td className="px-4 py-3 text-xs text-[#1f2937]" style={{ fontFamily: 'Poppins' }}>
                              {applicant.dateApplied}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-[#e5e7eb] bg-gray-50 flex justify-between items-center">
                  <div className="text-sm text-gray-600" style={{ fontFamily: 'Poppins' }}>
                    Total: <span className="font-semibold">{selectedList.totalApplicants}</span> beneficiaries
                  </div>
                  <div className="flex gap-3">
                    {!selectedList.forwardedToMSWDO && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          handleForward(selectedList);
                          handleCloseDetails();
                        }}
                        className="px-6 py-2 bg-[#1e3c72] text-white rounded-lg hover:bg-[#2a5298] transition-colors flex items-center gap-2"
                        style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                      >
                        <Send className="w-4 h-4" />
                        Forward to MSWDO
                      </motion.button>
                    )}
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
