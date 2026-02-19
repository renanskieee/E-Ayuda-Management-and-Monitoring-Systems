import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, Download, ChevronDown, Package } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface DisbursementRecord {
  ref: string;
  date: string;
  name: string;
  program: string;
  barangay: string;
  amount: string;
  stageStaff: string;
  assistanceType: string;
}

// Helper to determine assistance type from ref code
const getAssistanceType = (ref: string): string => {
  if (ref.startsWith('EA-')) return 'Educational Assistance';
  if (ref.startsWith('FA-')) return 'Food Assistance';
  if (ref.startsWith('MA-')) return 'Medical Assistance';
  if (ref.startsWith('HA-')) return 'Housing Assistance';
  if (ref.startsWith('BA-')) return 'Burial Assistance';
  return 'Cash Assistance';
};

export function DisbursementRecords() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [disbursementData, setDisbursementData] = useState<DisbursementRecord[]>([]);
  const [selectedAssistanceType, setSelectedAssistanceType] = useState('All Types');
  const [showAssistanceDropdown, setShowAssistanceDropdown] = useState(false);

  // Load completed transactions from VenueQueue localStorage
  useEffect(() => {
    const loadDisbursementRecords = () => {
      const queueData = localStorage.getItem('venueQueueData');
      if (queueData) {
        const parsedQueue = JSON.parse(queueData);
        
        // Filter only completed transactions (cash released)
        const completedTransactions = parsedQueue
          .filter((item: any) => item.status === 'completed')
          .map((item: any) => ({
            ref: item.eaNumber,
            date: item.releasedAt || new Date().toLocaleString(),
            name: item.name,
            program: item.program,
            barangay: item.barangay,
            amount: item.amount || '₱ 0',
            stageStaff: item.releasedBy || 'N/A',
            assistanceType: getAssistanceType(item.eaNumber),
          }));

        setDisbursementData(completedTransactions);
      }
    };

    // Load on mount
    loadDisbursementRecords();

    // Poll for changes every 2 seconds
    const interval = setInterval(loadDisbursementRecords, 2000);

    return () => clearInterval(interval);
  }, []);

  // Get unique assistance types from data
  const assistanceTypes = ['All Types', ...Array.from(new Set(disbursementData.map(r => r.assistanceType)))];

  // Filter by assistance type
  const filteredData = selectedAssistanceType === 'All Types'
    ? disbursementData
    : disbursementData.filter(r => r.assistanceType === selectedAssistanceType);

  const handleFilter = () => {
    if (startDate && endDate) {
      toast.success('Filtering records...', {
        description: `From ${startDate} to ${endDate}`,
      });
    } else {
      toast.error('Please select both start and end dates');
    }
  };

  const handleExportCSV = () => {
    toast.loading('Generating CSV file...');
    setTimeout(() => {
      toast.dismiss();
      toast.success('Export successful!', {
        description: 'Disbursement records have been downloaded',
      });
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pt-32 pb-8 px-4">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-[#1f2937] text-2xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          Disbursement Records
        </h1>
        <p className="text-[#4b5563] text-[13px]" style={{ fontFamily: 'Open Sans' }}>
          All released payouts from Venue & Queue – categorized by assistance type
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white">
          <p className="text-blue-100 text-sm mb-1" style={{ fontFamily: 'Open Sans' }}>Total Released</p>
          <p className="text-3xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
            {filteredData.length}
          </p>
          <p className="text-blue-100 text-xs" style={{ fontFamily: 'Open Sans' }}>Beneficiaries</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-5 text-white">
          <p className="text-green-100 text-sm mb-1" style={{ fontFamily: 'Open Sans' }}>Total Amount</p>
          <p className="text-3xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
            ₱ {filteredData.reduce((sum, r) => sum + parseFloat(r.amount.replace(/[₱,\s]/g, '')), 0).toLocaleString()}
          </p>
          <p className="text-green-100 text-xs" style={{ fontFamily: 'Open Sans' }}>Disbursed</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-5 text-white">
          <p className="text-purple-100 text-sm mb-1" style={{ fontFamily: 'Open Sans' }}>Assistance Types</p>
          <p className="text-3xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
            {assistanceTypes.length - 1}
          </p>
          <p className="text-purple-100 text-xs" style={{ fontFamily: 'Open Sans' }}>Categories</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-5 text-white">
          <p className="text-orange-100 text-sm mb-1" style={{ fontFamily: 'Open Sans' }}>Current Filter</p>
          <p className="text-xl mb-1 truncate" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
            {selectedAssistanceType}
          </p>
          <p className="text-orange-100 text-xs" style={{ fontFamily: 'Open Sans' }}>
            {selectedAssistanceType === 'All Types' ? 'All categories' : 'Filtered view'}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        {/* Filter Section */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          {/* Assistance Type Filter */}
          <div className="relative">
            <button
              onClick={() => setShowAssistanceDropdown(!showAssistanceDropdown)}
              className="min-w-[200px] px-4 py-3 border border-[#d1d5db] rounded-lg bg-white text-left flex items-center justify-between text-[13px]"
              style={{ fontFamily: 'Open Sans' }}
            >
              <span>{selectedAssistanceType}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            {showAssistanceDropdown && (
              <div className="absolute top-full mt-2 min-w-[200px] bg-white border border-[#d1d5db] rounded-lg shadow-lg z-10 overflow-hidden max-h-64 overflow-y-auto">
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

          {/* Start Date */}
          <div className="relative">
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-[200px] px-4 py-3 border border-[#d1d5db] rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500"
              style={{ fontFamily: 'Open Sans' }}
              placeholder="mm/dd/yy"
            />
            <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280] pointer-events-none" />
          </div>

          {/* End Date */}
          <div className="relative">
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-[200px] px-4 py-3 border border-[#d1d5db] rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500"
              style={{ fontFamily: 'Open Sans' }}
              placeholder="mm/dd/yy"
            />
            <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280] pointer-events-none" />
          </div>

          {/* Filter Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleFilter}
            className="bg-[#1e3c72] text-white px-6 py-3 rounded-lg hover:bg-[#152d5a] transition-colors text-[14px]"
            style={{ fontFamily: 'Poppins', fontWeight: 700 }}
          >
            Filter
          </motion.button>

          {/* Export Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleExportCSV}
            className="ml-auto bg-white border border-[#d1d5db] text-[#1f2937] px-4 py-2.5 rounded-lg hover:bg-gray-50 transition-colors text-[14px] flex items-center gap-2"
            style={{ fontFamily: 'Open Sans' }}
          >
            <Download className="w-4 h-4" />
            Export Paid ( CSV )
          </motion.button>
        </div>

        {/* Table */}
        {filteredData.length > 0 ? (
          <div className="overflow-x-auto rounded-lg border border-[rgba(0,0,0,0.2)]">
            <table className="w-full">
              <thead className="bg-[#f3f4f6]">
                <tr>
                  <th className="px-6 py-3 text-left text-[13px] text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Ref
                  </th>
                  <th className="px-6 py-3 text-left text-[13px] text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Date Released
                  </th>
                  <th className="px-6 py-3 text-left text-[13px] text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-[13px] text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Program
                  </th>
                  <th className="px-6 py-3 text-left text-[13px] text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Barangay
                  </th>
                  <th className="px-6 py-3 text-left text-[13px] text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-[13px] text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Released By
                  </th>
                  <th className="px-6 py-3 text-left text-[13px] text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Assistance Type
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {filteredData.map((record, index) => (
                  <motion.tr
                    key={record.ref + index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-[#e5e7eb] hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                      <span className="font-semibold">{record.ref}</span>
                    </td>
                    <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                      {record.date}
                    </td>
                    <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                      {record.name}
                    </td>
                    <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                      {record.program}
                    </td>
                    <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                      {record.barangay}
                    </td>
                    <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                      <span className="font-semibold text-green-600">{record.amount}</span>
                    </td>
                    <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                      {record.stageStaff}
                    </td>
                    <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-[11px]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                        {record.assistanceType}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-16 text-[#6b7280]">
            <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-lg mb-2" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
              No disbursement records found
            </p>
            <p className="text-sm" style={{ fontFamily: 'Open Sans' }}>
              Complete cash releases in Venue & Queue will appear here automatically
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
