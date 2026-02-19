import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronDown, FolderOpen, Calendar, Users, FileText, X, Printer, RefreshCw, Package, Upload } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { TicketModal } from './TicketModal';

interface Beneficiary {
  ref: string;
  name: string;
  barangay: string;
  program: string;
  amount: string;
  schedule: string;
  queue: string;
  status: 'Queued' | 'Verified' | 'Released';
}

interface ReceivedList {
  id: string;
  barangay: string;
  assistanceType: string;
  dateReceived: string;
  beneficiaries: Beneficiary[];
  status: 'New' | 'Reviewed' | 'Processing' | 'Completed';
  forwardedBy: string;
}

const receivedListsData: ReceivedList[] = [
  {
    id: 'RCV-2024-001',
    barangay: 'Poblacion',
    assistanceType: 'Educational Assistance',
    dateReceived: 'January 15, 2024',
    forwardedBy: 'Maria Santos (Brgy. Secretary)',
    status: 'New',
    beneficiaries: [
      {
        ref: 'EA-000001',
        name: 'Jose Lopez',
        barangay: 'Poblacion',
        program: 'Student',
        amount: '₱ 1,500',
        schedule: '2025-10-21',
        queue: 'Q101',
        status: 'Queued',
      },
      {
        ref: 'EA-000002',
        name: 'Oscar Dizon',
        barangay: 'Poblacion',
        program: 'Student',
        amount: '₱ 1,500',
        schedule: '2025-10-21',
        queue: 'Q102',
        status: 'Queued',
      },
      {
        ref: 'EA-000003',
        name: 'Ramon Ramos',
        barangay: 'Poblacion',
        program: 'Student',
        amount: '₱ 1,500',
        schedule: '2025-10-21',
        queue: 'Q103',
        status: 'Queued',
      },
    ],
  },
  {
    id: 'RCV-2024-002',
    barangay: 'San Isidro',
    assistanceType: 'Food Assistance',
    dateReceived: 'January 14, 2024',
    forwardedBy: 'Juan Dela Cruz (Brgy. Secretary)',
    status: 'Reviewed',
    beneficiaries: [
      {
        ref: 'FA-000004',
        name: 'Laura Serrano',
        barangay: 'San Isidro',
        program: 'Farmers',
        amount: '₱ 2,000',
        schedule: '2025-10-22',
        queue: 'Q201',
        status: 'Queued',
      },
      {
        ref: 'FA-000005',
        name: 'Gloria Alvarez',
        barangay: 'San Isidro',
        program: 'Farmers',
        amount: '₱ 2,000',
        schedule: '2025-10-22',
        queue: 'Q202',
        status: 'Queued',
      },
    ],
  },
  {
    id: 'RCV-2024-003',
    barangay: 'Santa Cruz',
    assistanceType: 'Medical Assistance',
    dateReceived: 'January 13, 2024',
    forwardedBy: 'Pedro Garcia (Brgy. Secretary)',
    status: 'Processing',
    beneficiaries: [
      {
        ref: 'MA-000006',
        name: 'May Dizon',
        barangay: 'Santa Cruz',
        program: 'Senior',
        amount: '₱ 3,000',
        schedule: '2025-10-23',
        queue: 'Q301',
        status: 'Queued',
      },
      {
        ref: 'MA-000007',
        name: 'Carlos Reyes',
        barangay: 'Santa Cruz',
        program: 'Senior',
        amount: '₱ 3,000',
        schedule: '2025-10-23',
        queue: 'Q302',
        status: 'Queued',
      },
      {
        ref: 'MA-000008',
        name: 'Ana Martinez',
        barangay: 'Santa Cruz',
        program: 'Senior',
        amount: '₱ 3,000',
        schedule: '2025-10-23',
        queue: 'Q303',
        status: 'Queued',
      },
      {
        ref: 'MA-000009',
        name: 'Roberto Santos',
        barangay: 'Santa Cruz',
        program: 'Senior',
        amount: '₱ 3,000',
        schedule: '2025-10-23',
        queue: 'Q304',
        status: 'Queued',
      },
    ],
  },
  {
    id: 'RCV-2024-004',
    barangay: 'Bagong Silang',
    assistanceType: 'Educational Assistance',
    dateReceived: 'January 12, 2024',
    forwardedBy: 'Lisa Ramos (Brgy. Secretary)',
    status: 'New',
    beneficiaries: [
      {
        ref: 'EA-000010',
        name: 'Michael Cruz',
        barangay: 'Bagong Silang',
        program: 'Student',
        amount: '₱ 1,500',
        schedule: '2025-10-24',
        queue: 'Q401',
        status: 'Queued',
      },
      {
        ref: 'EA-000011',
        name: 'Sarah Lopez',
        barangay: 'Bagong Silang',
        program: 'Student',
        amount: '₱ 1,500',
        schedule: '2025-10-24',
        queue: 'Q402',
        status: 'Queued',
      },
    ],
  },
  {
    id: 'RCV-2024-005',
    barangay: 'Poblacion',
    assistanceType: 'Disaster Relief',
    dateReceived: 'January 11, 2024',
    forwardedBy: 'Maria Santos (Brgy. Secretary)',
    status: 'Completed',
    beneficiaries: [
      {
        ref: 'DR-000012',
        name: 'Antonio Flores',
        barangay: 'Poblacion',
        program: 'Disaster Victims',
        amount: '₱ 5,000',
        schedule: '2025-10-25',
        queue: 'Q501',
        status: 'Queued',
      },
      {
        ref: 'DR-000013',
        name: 'Elena Torres',
        barangay: 'Poblacion',
        program: 'Disaster Victims',
        amount: '₱ 5,000',
        schedule: '2025-10-25',
        queue: 'Q502',
        status: 'Queued',
      },
      {
        ref: 'DR-000014',
        name: 'Ricardo Mendoza',
        barangay: 'Poblacion',
        program: 'Disaster Victims',
        amount: '₱ 5,000',
        schedule: '2025-10-25',
        queue: 'Q503',
        status: 'Queued',
      },
    ],
  },
];

export function BeneficiaryList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAssistanceType, setSelectedAssistanceType] = useState('All Types');
  const [selectedBarangay, setSelectedBarangay] = useState('All Barangays');
  const [showAssistanceDropdown, setShowAssistanceDropdown] = useState(false);
  const [showBarangayDropdown, setShowBarangayDropdown] = useState(false);
  const [selectedList, setSelectedList] = useState<ReceivedList | null>(null);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<Beneficiary | null>(null);

  const assistanceTypes = ['All Types', 'Educational Assistance', 'Food Assistance', 'Medical Assistance', 'Disaster Relief'];
  const barangays = ['All Barangays', 'Poblacion', 'San Isidro', 'Santa Cruz', 'Bagong Silang'];

  const getStatusColor = (status: ReceivedList['status']) => {
    switch (status) {
      case 'New':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Reviewed':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Processing':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Completed':
        return 'bg-green-100 text-green-700 border-green-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getAssistanceTypeIcon = (type: string) => {
    if (type.includes('Educational')) return '📚';
    if (type.includes('Food')) return '🍚';
    if (type.includes('Medical')) return '⚕️';
    if (type.includes('Disaster')) return '🆘';
    return '📋';
  };

  const handleOpenList = (list: ReceivedList) => {
    setSelectedList(list);
  };

  const handleCloseList = () => {
    setSelectedList(null);
  };

  const handlePrintTickets = (listId: string) => {
    toast.loading('Generating tickets...');
    setTimeout(() => {
      toast.dismiss();
      toast.success(`Tickets printed for ${listId}!`);
    }, 2000);
  };

  const handleRegenerateQR = (listId: string) => {
    toast.loading('Regenerating QR codes...');
    setTimeout(() => {
      toast.dismiss();
      toast.success(`QR codes regenerated for ${listId}!`);
    }, 2000);
  };

  const handleTicketAction = (beneficiary: Beneficiary) => {
    setSelectedBeneficiary(beneficiary);
  };

  const handleImportToVenue = () => {
    if (!selectedList) return;
    
    toast.loading('Importing list to Venue & Queue Management...');
    
    // Simulate import process
    setTimeout(() => {
      toast.dismiss();
      toast.success('List imported successfully!', {
        description: `${selectedList.beneficiaries.length} beneficiaries with unique QR codes have been sent to Venue & Queue Management`,
      });
      
      // Store in localStorage to share between components
      const existingData = localStorage.getItem('venueQueueData');
      const currentData = existingData ? JSON.parse(existingData) : [];
      
      // Transform beneficiaries to queue format
      const queueItems = selectedList.beneficiaries.map(b => ({
        queueNumber: b.queue,
        name: b.name,
        program: b.program,
        barangay: b.barangay,
        eaNumber: b.ref,
        status: 'waiting',
        amount: b.amount,
        schedule: b.schedule,
      }));
      
      localStorage.setItem('venueQueueData', JSON.stringify([...currentData, ...queueItems]));
      
      handleCloseList();
    }, 2000);
  };

  const filteredLists = receivedListsData.filter((list) => {
    const matchesSearch = 
      list.barangay.toLowerCase().includes(searchQuery.toLowerCase()) ||
      list.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      list.forwardedBy.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedAssistanceType === 'All Types' || list.assistanceType === selectedAssistanceType;
    const matchesBarangay = selectedBarangay === 'All Barangays' || list.barangay === selectedBarangay;
    
    return matchesSearch && matchesType && matchesBarangay;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6 pt-20 pb-8 px-4">
      <div className="mb-6">
        <h1 className="text-[#1f2937] text-2xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          Final Beneficiary Lists - Received from Barangays
        </h1>
        <p className="text-[#6b7280] text-sm" style={{ fontFamily: 'Open Sans' }}>
          View and manage validated applicant lists forwarded by barangay offices
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        {/* Search and Filter Bar */}
        <div className="flex flex-wrap gap-4 mb-6">
          {/* Search Input */}
          <div className="flex-1 min-w-[232px] relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280]" />
            <input
              type="text"
              placeholder="Search by barangay, ID, or staff name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-[#d1d5db] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-[13px]"
              style={{ fontFamily: 'Open Sans' }}
            />
          </div>

          {/* Assistance Type Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setShowAssistanceDropdown(!showAssistanceDropdown);
                setShowBarangayDropdown(false);
              }}
              className="min-w-[180px] px-4 py-3 border border-[#d1d5db] rounded-lg bg-white text-left flex items-center justify-between text-[13px]"
              style={{ fontFamily: 'Open Sans' }}
            >
              <span>{selectedAssistanceType}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            {showAssistanceDropdown && (
              <div className="absolute top-full mt-2 min-w-[180px] bg-white border border-[#d1d5db] rounded-lg shadow-lg z-10 overflow-hidden">
                {assistanceTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setSelectedAssistanceType(type);
                      setShowAssistanceDropdown(false);
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 text-[13px]"
                    style={{ fontFamily: 'Open Sans' }}
                  >
                    {type}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Barangay Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setShowBarangayDropdown(!showBarangayDropdown);
                setShowAssistanceDropdown(false);
              }}
              className="w-[146px] px-4 py-3 border border-[#d1d5db] rounded-lg bg-white text-left flex items-center justify-between text-[13px]"
              style={{ fontFamily: 'Open Sans' }}
            >
              <span>{selectedBarangay}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            {showBarangayDropdown && (
              <div className="absolute top-full mt-2 w-[146px] bg-white border border-[#d1d5db] rounded-lg shadow-lg z-10 overflow-hidden">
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
        </div>

        {/* Received Lists Table */}
        <div className="overflow-x-auto rounded-lg border border-[#e5e7eb]">
          <table className="w-full">
            <thead className="bg-[#f9fafb] border-b border-[#e5e7eb]">
              <tr>
                <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                  List ID
                </th>
                <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                  Barangay
                </th>
                <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                  Assistance Type
                </th>
                <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                  Date Received
                </th>
                <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                  Beneficiaries
                </th>
                <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                  Forwarded By
                </th>
                <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                  Status
                </th>
                <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredLists.map((list, index) => (
                <motion.tr
                  key={list.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-[#e5e7eb] hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => handleOpenList(list)}
                >
                  <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-blue-500" />
                      <span className="font-semibold">{list.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                    {list.barangay}
                  </td>
                  <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{getAssistanceTypeIcon(list.assistanceType)}</span>
                      <span>{list.assistanceType}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>{list.dateReceived}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="font-semibold">{list.beneficiaries.length}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                    {list.forwardedBy}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[12px] border ${getStatusColor(list.status)}`} style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      {list.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenList(list);
                      }}
                      className="px-4 py-1.5 bg-[#1e3c72] text-white rounded-md text-[12px] hover:bg-[#152d5a] transition-colors flex items-center gap-2"
                      style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                    >
                      <FolderOpen className="w-4 h-4" />
                      Open
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredLists.length === 0 && (
          <div className="text-center py-12 text-[#6b7280]">
            <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p style={{ fontFamily: 'Poppins' }}>No received lists found</p>
            <p className="text-sm mt-2" style={{ fontFamily: 'Open Sans' }}>Try adjusting your filters or search query</p>
          </div>
        )}
      </div>

      {/* List Detail Modal */}
      <AnimatePresence>
        {selectedList && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
              onClick={handleCloseList}
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.2 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl max-h-[90vh] z-[61] overflow-hidden"
            >
              <div className="bg-white rounded-xl shadow-2xl">
                {/* Modal Header */}
                <div className="p-6 bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                        <FolderOpen className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                          {selectedList.assistanceType} - {selectedList.barangay}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-blue-100">
                          <span className="flex items-center gap-1">
                            <FileText className="w-4 h-4" />
                            {selectedList.id}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            Received: {selectedList.dateReceived}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {selectedList.beneficiaries.length} Beneficiaries
                          </span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={handleCloseList}
                      className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Info Section */}
                  <div className="mt-4 p-4 bg-white/10 rounded-lg">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-blue-100 mb-1">Forwarded By:</p>
                        <p className="font-semibold">{selectedList.forwardedBy}</p>
                      </div>
                      <div>
                        <p className="text-blue-100 mb-1">Status:</p>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs border ${getStatusColor(selectedList.status)} bg-white`}>
                          {selectedList.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="px-6 py-4 border-b border-[#e5e7eb] bg-gray-50 flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleImportToVenue}
                    className="bg-gradient-to-r from-green-500 to-green-600 text-white px-5 py-2 rounded-lg flex items-center gap-2 hover:from-green-600 hover:to-green-700 transition-colors text-sm shadow-md"
                    style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                  >
                    <Upload className="w-4 h-4" />
                    Import to Venue & Queue
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handlePrintTickets(selectedList.id)}
                    className="bg-[#1e3c72] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#152d5a] transition-colors text-sm"
                    style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                  >
                    <Printer className="w-4 h-4" />
                    Print All Tickets
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleRegenerateQR(selectedList.id)}
                    className="bg-[#1e3c72] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#152d5a] transition-colors text-sm"
                    style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                  >
                    <RefreshCw className="w-4 h-4" />
                    Regenerate QR/Queue
                  </motion.button>
                </div>

                {/* Beneficiaries Table */}
                <div className="p-6 max-h-[50vh] overflow-y-auto">
                  <div className="overflow-x-auto rounded-lg border border-[#e5e7eb]">
                    <table className="w-full">
                      <thead className="bg-[#f9fafb] border-b border-[#e5e7eb] sticky top-0">
                        <tr>
                          <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Ref
                          </th>
                          <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Name
                          </th>
                          <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Program
                          </th>
                          <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Amount
                          </th>
                          <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Schedule
                          </th>
                          <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Queue
                          </th>
                          <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedList.beneficiaries.map((beneficiary, index) => (
                          <motion.tr
                            key={beneficiary.ref}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="border-b border-[#e5e7eb] hover:bg-gray-50 transition-colors"
                          >
                            <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                              {beneficiary.ref}
                            </td>
                            <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                              {beneficiary.name}
                            </td>
                            <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                              {beneficiary.program}
                            </td>
                            <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                              {beneficiary.amount}
                            </td>
                            <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                              {beneficiary.schedule}
                            </td>
                            <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                              {beneficiary.queue}
                            </td>
                            <td className="px-6 py-4">
                              <span className="px-3 py-1 bg-[#fef3c7] text-[#92400e] rounded-full text-[12px]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                                {beneficiary.status}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <button
                                onClick={() => handleTicketAction(beneficiary)}
                                className="px-4 py-1.5 bg-[#1e3c72] text-white rounded-md text-[12px] hover:bg-[#152d5a] transition-colors"
                                style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                              >
                                Ticket
                              </button>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="p-6 border-t border-[#e5e7eb] bg-gray-50 flex justify-end">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCloseList}
                    className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                    style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                  >
                    Close
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Ticket Modal */}
      {selectedBeneficiary && (
        <TicketModal
          beneficiary={selectedBeneficiary}
          onClose={() => setSelectedBeneficiary(null)}
        />
      )}
    </div>
  );
}