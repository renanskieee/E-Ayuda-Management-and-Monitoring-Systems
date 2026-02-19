import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, RefreshCw, CheckCircle, Clock, XCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { ActionConfirmationModal } from './ActionConfirmationModal';

interface QueueItem {
  queueNumber: string;
  name: string;
  program: string;
  barangay: string;
  eaNumber: string;
  status: 'waiting' | 'verification' | 'verified' | 'authorized' | 'completed';
  verifiedBy?: string;
  verifiedAt?: string;
  authorizedBy?: string;
  authorizedAt?: string;
  releasedBy?: string;
  releasedAt?: string;
  amount?: string;
  schedule?: string;
}

const initialQueueData: QueueItem[] = [];

export function VenueQueue() {
  const [selectedBarangay, setSelectedBarangay] = useState('All Barangays');
  const [selectedProgram, setSelectedProgram] = useState('All Programs');
  const [showBarangayDropdown, setShowBarangayDropdown] = useState(false);
  const [showProgramDropdown, setShowProgramDropdown] = useState(false);
  const [queueData, setQueueData] = useState<QueueItem[]>(initialQueueData);
  
  // Window states - hold the current resident at each window
  const [window1Resident, setWindow1Resident] = useState<QueueItem | null>(null);
  const [window2Resident, setWindow2Resident] = useState<QueueItem | null>(null);
  const [window3Resident, setWindow3Resident] = useState<QueueItem | null>(null);
  
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'verify' | 'authorize' | 'release'>('verify');
  const [currentRef, setCurrentRef] = useState('');

  // Load queue data from localStorage on mount
  useEffect(() => {
    const storedData = localStorage.getItem('venueQueueData');
    if (storedData) {
      const parsedData = JSON.parse(storedData);
      setQueueData(parsedData);
    }
  }, []);

  const barangays = ['All Barangays', 'Poblacion', 'San Isidro', 'Santa Cruz'];
  const programs = ['All Programs', 'Student', 'Farmers', 'Senior'];

  const handleIssueQueueTickets = () => {
    toast.loading('Generating queue tickets...');
    setTimeout(() => {
      toast.dismiss();
      toast.success('Queue tickets issued successfully!');
    }, 2000);
  };

  const handleRefresh = () => {
    toast.info('Refreshing queue data...');
    setTimeout(() => {
      toast.dismiss();
      toast.success('Queue refreshed!');
    }, 1000);
  };

  // Send resident from Queue Waiting Area to Window 1
  const sendToWindow1 = (item: QueueItem) => {
    if (item.status !== 'waiting') {
      toast.error('This resident has already been processed!');
      return;
    }
    
    // Update status to 'verification'
    setQueueData(prev => prev.map(q => 
      q.eaNumber === item.eaNumber ? { ...q, status: 'verification' } : q
    ));
    
    setWindow1Resident(item);
    toast.success(`${item.name} sent to Window 1 for verification`);
  };

  // Complete verification and send to Window 2
  const completeVerification = (staffName: string) => {
    if (!window1Resident) return;
    
    const timestamp = new Date().toLocaleString();
    const updatedResident = {
      ...window1Resident,
      status: 'verified' as const,
      verifiedBy: staffName,
      verifiedAt: timestamp,
    };
    
    // Update queue data
    setQueueData(prev => prev.map(q => 
      q.eaNumber === window1Resident.eaNumber ? updatedResident : q
    ));
    
    // Move to Window 2
    setWindow2Resident(updatedResident);
    setWindow1Resident(null);
    
    toast.success(`${window1Resident.eaNumber} verified by ${staffName}!`, {
      description: 'Forwarded to Window 2 for authorization',
    });
    
    closeModal();
  };

  // Complete authorization and send to Window 3
  const completeAuthorization = (staffName: string) => {
    if (!window2Resident) return;
    
    const timestamp = new Date().toLocaleString();
    const updatedResident = {
      ...window2Resident,
      status: 'authorized' as const,
      authorizedBy: staffName,
      authorizedAt: timestamp,
    };
    
    // Update queue data
    setQueueData(prev => prev.map(q => 
      q.eaNumber === window2Resident.eaNumber ? updatedResident : q
    ));
    
    // Move to Window 3
    setWindow3Resident(updatedResident);
    setWindow2Resident(null);
    
    toast.success(`${window2Resident.eaNumber} authorized by ${staffName}!`, {
      description: 'Forwarded to Window 3 for cash release',
    });
    
    closeModal();
  };

  // Complete cash release
  const completeCashRelease = (staffName: string) => {
    if (!window3Resident) return;
    
    const timestamp = new Date().toLocaleString();
    const updatedResident = {
      ...window3Resident,
      status: 'completed' as const,
      releasedBy: staffName,
      releasedAt: timestamp,
    };
    
    // Update queue data
    const newQueueData = queueData.map(q => 
      q.eaNumber === window3Resident.eaNumber ? updatedResident : q
    );
    setQueueData(newQueueData);
    
    // Save to localStorage for Disbursement Records
    localStorage.setItem('venueQueueData', JSON.stringify(newQueueData));
    
    // Remove from Window 3
    setWindow3Resident(null);
    
    toast.success(`${window3Resident.eaNumber} cash released by ${staffName}!`, {
      description: 'Transaction completed and saved to Disbursement Records',
    });
    
    closeModal();
  };

  const openModal = (type: 'verify' | 'authorize' | 'release', ref: string) => {
    setModalType(type);
    setCurrentRef(ref);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const handleConfirmAction = (staffName: string) => {
    if (modalType === 'verify') {
      completeVerification(staffName);
    } else if (modalType === 'authorize') {
      completeAuthorization(staffName);
    } else {
      completeCashRelease(staffName);
    }
  };

  const getStatusBadge = (status: QueueItem['status']) => {
    switch (status) {
      case 'waiting':
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>Waiting</span>;
      case 'verification':
        return <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded flex items-center gap-1" style={{ fontFamily: 'Poppins', fontWeight: 600 }}><Clock className="w-3 h-3" />Verifying</span>;
      case 'verified':
        return <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded flex items-center gap-1" style={{ fontFamily: 'Poppins', fontWeight: 600 }}><Clock className="w-3 h-3" />Authorizing</span>;
      case 'authorized':
        return <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded flex items-center gap-1" style={{ fontFamily: 'Poppins', fontWeight: 600 }}><Clock className="w-3 h-3" />Releasing</span>;
      case 'completed':
        return <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded flex items-center gap-1" style={{ fontFamily: 'Poppins', fontWeight: 600 }}><CheckCircle className="w-3 h-3" />Completed</span>;
    }
  };

  // Filter active queue (not completed)
  const activeQueue = queueData.filter(item => item.status !== 'completed');

  return (
    <div className="max-w-7xl mx-auto space-y-6 pt-32 pb-8">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-[#1f2937] text-2xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          Venue and Queue Operations
        </h1>
        <p className="text-[#6b7280] text-sm" style={{ fontFamily: 'Open Sans' }}>
          Sequential workflow: Queue → Verification → Authorization → Cash Release
        </p>
      </div>

      {/* Filters and Actions */}
      <div className="flex items-center gap-4 mb-6">
        {/* Barangay Filter */}
        <div className="relative">
          <button
            onClick={() => {
              setShowBarangayDropdown(!showBarangayDropdown);
              setShowProgramDropdown(false);
            }}
            className="w-[150px] px-4 py-2.5 border border-[#d1d5db] rounded-lg bg-white text-left flex items-center justify-between text-[13px]"
            style={{ fontFamily: 'Open Sans' }}
          >
            <span>{selectedBarangay}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          {showBarangayDropdown && (
            <div className="absolute top-full mt-2 w-[150px] bg-white border border-[#d1d5db] rounded-lg shadow-lg z-10 overflow-hidden">
              {barangays.map((barangay) => (
                <button
                  key={barangay}
                  onClick={() => {
                    setSelectedBarangay(barangay);
                    setShowBarangayDropdown(false);
                  }}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 text-[13px]"
                  style={{ fontFamily: 'Open Sans' }}
                >
                  {barangay}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Program Filter */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProgramDropdown(!showProgramDropdown);
              setShowBarangayDropdown(false);
            }}
            className="w-[150px] px-4 py-2.5 border border-[#d1d5db] rounded-lg bg-white text-left flex items-center justify-between text-[13px]"
            style={{ fontFamily: 'Open Sans' }}
          >
            <span>{selectedProgram}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          {showProgramDropdown && (
            <div className="absolute top-full mt-2 w-[150px] bg-white border border-[#d1d5db] rounded-lg shadow-lg z-10 overflow-hidden">
              {programs.map((program) => (
                <button
                  key={program}
                  onClick={() => {
                    setSelectedProgram(program);
                    setShowProgramDropdown(false);
                  }}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 text-[13px]"
                  style={{ fontFamily: 'Open Sans' }}
                >
                  {program}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 ml-auto">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleIssueQueueTickets}
            className="bg-[#1e3c72] text-white px-6 py-2.5 rounded-lg hover:bg-[#152d5a] transition-colors text-[14px]"
            style={{ fontFamily: 'Poppins', fontWeight: 700 }}
          >
            Issue Queue Tickets
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleRefresh}
            className="bg-[#9ca3af] text-white px-6 py-2.5 rounded-lg hover:bg-[#6b7280] transition-colors text-[14px] flex items-center gap-2"
            style={{ fontFamily: 'Poppins', fontWeight: 700 }}
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </motion.button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Queue Waiting Area */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[#1f2937] text-lg" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                Queue Waiting Area
              </h2>
              <span className="text-[#6b7280] text-sm" style={{ fontFamily: 'Poppins' }}>
                Active: {activeQueue.length}
              </span>
            </div>

            {/* Queue List */}
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
              {activeQueue.map((item, index) => (
                <motion.div
                  key={item.queueNumber}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between p-4 bg-[#f9fafb] rounded-lg border border-[#e5e7eb] hover:border-[#1e3c72] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-[#1e3c72] rounded-lg flex items-center justify-center text-white" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                      {item.queueNumber}
                    </div>
                    <div>
                      <h3 className="text-[#1f2937] mb-1" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                        {item.name} <span className="text-[#6b7280]">({item.program})</span>
                      </h3>
                      <p className="text-[#6b7280] text-sm mb-1" style={{ fontFamily: 'Open Sans' }}>
                        {item.barangay} • {item.eaNumber}
                      </p>
                      {getStatusBadge(item.status)}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: item.status === 'waiting' ? 1.05 : 1 }}
                      whileTap={{ scale: item.status === 'waiting' ? 0.95 : 1 }}
                      onClick={() => item.status === 'waiting' && sendToWindow1(item)}
                      disabled={item.status !== 'waiting'}
                      className={`px-4 py-2 rounded-md transition-colors text-[13px] ${
                        item.status === 'waiting'
                          ? 'bg-[#1e3c72] text-white hover:bg-[#152d5a]'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                      style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                    >
                      Send to Window 1
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Windows */}
        <div className="space-y-4">
          {/* Window 1 - Verification */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-white rounded-xl shadow-sm p-5 border-2 ${
              window1Resident ? 'border-[#3b82f6]' : 'border-gray-200'
            }`}
          >
            <h3 className="text-[#1f2937] mb-2" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
              Window 1 – Verification
            </h3>
            <p className="text-[#6b7280] text-sm mb-4" style={{ fontFamily: 'Open Sans' }}>
              Verify physical documents
            </p>
            
            {window1Resident ? (
              <>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                  <p className="text-[#1f2937] mb-1" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    {window1Resident.name}
                  </p>
                  <p className="text-[#6b7280] text-sm" style={{ fontFamily: 'Open Sans' }}>
                    {window1Resident.eaNumber} • {window1Resident.barangay}
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => openModal('verify', window1Resident.eaNumber)}
                  className="w-full bg-[#1e3c72] text-white py-2.5 rounded-lg hover:bg-[#152d5a] transition-colors"
                  style={{ fontFamily: 'Poppins', fontWeight: 700 }}
                >
                  Verify
                </motion.button>
              </>
            ) : (
              <div className="text-center py-8 text-[#9ca3af]" style={{ fontFamily: 'Open Sans' }}>
                No resident in queue
              </div>
            )}
          </motion.div>

          {/* Window 2 - Treasurer Confirmation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`bg-white rounded-xl shadow-sm p-5 border-2 ${
              window2Resident ? 'border-[#f97316]' : 'border-gray-200'
            }`}
          >
            <h3 className="text-[#1f2937] mb-2" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
              Window 2 – Treasurer Confirmation
            </h3>
            <p className="text-[#6b7280] text-sm mb-4" style={{ fontFamily: 'Open Sans' }}>
              Authorize fund release
            </p>
            
            {window2Resident ? (
              <>
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-3">
                  <p className="text-[#1f2937] mb-1" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    {window2Resident.name}
                  </p>
                  <p className="text-[#6b7280] text-sm mb-1" style={{ fontFamily: 'Open Sans' }}>
                    {window2Resident.eaNumber} • {window2Resident.barangay}
                  </p>
                  {window2Resident.verifiedBy && (
                    <p className="text-[#10b981] text-xs flex items-center gap-1" style={{ fontFamily: 'Open Sans' }}>
                      <CheckCircle className="w-3 h-3" />
                      Verified by {window2Resident.verifiedBy}
                    </p>
                  )}
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => openModal('authorize', window2Resident.eaNumber)}
                  className="w-full bg-[#1e3c72] text-white py-2.5 rounded-lg hover:bg-[#152d5a] transition-colors"
                  style={{ fontFamily: 'Poppins', fontWeight: 700 }}
                >
                  Authorize
                </motion.button>
              </>
            ) : (
              <div className="text-center py-8 text-[#9ca3af]" style={{ fontFamily: 'Open Sans' }}>
                Waiting for verification
              </div>
            )}
          </motion.div>

          {/* Window 3 - Cash Release */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`bg-white rounded-xl shadow-sm p-5 border-2 ${
              window3Resident ? 'border-[#22c55e]' : 'border-gray-200'
            }`}
          >
            <h3 className="text-[#1f2937] mb-2" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
              Window 3 – Cash Release
            </h3>
            <p className="text-[#6b7280] text-sm mb-4" style={{ fontFamily: 'Open Sans' }}>
              Disburse cash and acknowledge
            </p>
            
            {window3Resident ? (
              <>
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
                  <p className="text-[#1f2937] mb-1" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    {window3Resident.name}
                  </p>
                  <p className="text-[#6b7280] text-sm mb-1" style={{ fontFamily: 'Open Sans' }}>
                    {window3Resident.eaNumber} • {window3Resident.barangay}
                  </p>
                  {window3Resident.authorizedBy && (
                    <p className="text-[#10b981] text-xs flex items-center gap-1" style={{ fontFamily: 'Open Sans' }}>
                      <CheckCircle className="w-3 h-3" />
                      Authorized by {window3Resident.authorizedBy}
                    </p>
                  )}
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => openModal('release', window3Resident.eaNumber)}
                  className="w-full bg-[#1e3c72] text-white py-2.5 rounded-lg hover:bg-[#152d5a] transition-colors"
                  style={{ fontFamily: 'Poppins', fontWeight: 700 }}
                >
                  Release
                </motion.button>
              </>
            ) : (
              <div className="text-center py-8 text-[#9ca3af]" style={{ fontFamily: 'Open Sans' }}>
                Waiting for authorization
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Action Confirmation Modal */}
      <ActionConfirmationModal
        isOpen={modalOpen}
        onClose={closeModal}
        actionType={modalType}
        reference={currentRef}
        onConfirm={handleConfirmAction}
      />
    </div>
  );
}