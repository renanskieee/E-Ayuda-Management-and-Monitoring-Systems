import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QrCode, Scan, CheckCircle, XCircle, AlertCircle, Search, Users, FileText, Eye } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface BeneficiaryData {
  ref: string;
  name: string;
  barangay: string;
  program: string;
  status: 'Released' | 'Verified' | 'Queued';
  amount: string;
  date: string;
  releasedBy?: string;
}

export function QrVerification() {
  const [inputRef, setInputRef] = useState('');
  const [verifiedData, setVerifiedData] = useState<BeneficiaryData | null>(null);
  const [error, setError] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [releasedRecords, setReleasedRecords] = useState<BeneficiaryData[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [database, setDatabase] = useState<Record<string, BeneficiaryData>>({});

  // Load released cash records from localStorage
  useEffect(() => {
    const loadReleasedRecords = () => {
      const queueData = localStorage.getItem('venueQueueData');
      if (queueData) {
        const parsedQueue = JSON.parse(queueData);
        
        // Filter only completed (cash released) transactions
        const completed = parsedQueue
          .filter((item: any) => item.status === 'completed')
          .map((item: any) => ({
            ref: item.eaNumber,
            name: item.name,
            barangay: item.barangay,
            program: item.program,
            status: 'Released' as const,
            amount: item.amount || '₱ 0',
            date: item.releasedAt || new Date().toLocaleString(),
            releasedBy: item.releasedBy || 'N/A',
          }));

        setReleasedRecords(completed);

        // Build database for verification
        const db: Record<string, BeneficiaryData> = {};
        completed.forEach((record: BeneficiaryData) => {
          db[record.ref] = record;
        });
        setDatabase(db);
      }
    };

    // Load on mount
    loadReleasedRecords();

    // Poll for changes every 2 seconds
    const interval = setInterval(loadReleasedRecords, 2000);

    return () => clearInterval(interval);
  }, []);

  // Filter released records by search query
  const filteredRecords = releasedRecords.filter(record => 
    record.ref.toLowerCase().includes(searchQuery.toLowerCase()) ||
    record.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    record.barangay.toLowerCase().includes(searchQuery.toLowerCase()) ||
    record.program.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleVerify = () => {
    setError(false);
    const trimmedRef = inputRef.trim().toUpperCase();

    if (!trimmedRef) {
      toast.error('Please enter a reference number');
      return;
    }

    const data = database[trimmedRef];
    
    if (data) {
      setVerifiedData(data);
      setError(false);
      toast.success('Verification successful!', {
        description: `${data.name} - ${data.status}`,
      });
    } else {
      setVerifiedData(null);
      setError(true);
      toast.error('Record not found', {
        description: 'Please check the reference number and try again',
      });
    }
  };

  const handleSimulateScan = () => {
    setIsScanning(true);
    toast.loading('Scanning QR code...');
    
    setTimeout(() => {
      toast.dismiss();
      // Simulate scanning a random released record
      if (releasedRecords.length > 0) {
        const randomRecord = releasedRecords[Math.floor(Math.random() * releasedRecords.length)];
        setInputRef(randomRecord.ref);
        setVerifiedData(randomRecord);
        setError(false);
        setIsScanning(false);
        toast.success('QR Code scanned successfully!');
      } else {
        setIsScanning(false);
        toast.error('No records available to scan');
      }
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleVerify();
    }
  };

  const handleSelectRecord = (record: BeneficiaryData) => {
    setInputRef(record.ref);
    setVerifiedData(record);
    setError(false);
    toast.success('Record selected!', {
      description: `${record.name} loaded for verification`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Released':
        return 'bg-[#dcfce7] text-[#166534] border-[#86efac]';
      case 'Verified':
        return 'bg-[#dbeafe] text-[#1e40af] border-[#93c5fd]';
      case 'Queued':
        return 'bg-[#fef3c7] text-[#92400e] border-[#fde047]';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Released':
        return <CheckCircle className="w-5 h-5 text-[#22c55e]" />;
      case 'Verified':
        return <AlertCircle className="w-5 h-5 text-[#3b82f6]" />;
      case 'Queued':
        return <AlertCircle className="w-5 h-5 text-[#f59e0b]" />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pt-32 pb-8 px-4">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-[#1f2937] text-2xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          QR Verification Center
        </h1>
        <p className="text-[#4b5563] text-[13px]" style={{ fontFamily: 'Open Sans' }}>
          Scan or select from released cash applicants to verify their records
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-5 text-white">
          <p className="text-green-100 text-sm mb-1" style={{ fontFamily: 'Open Sans' }}>Total Released</p>
          <p className="text-3xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
            {releasedRecords.length}
          </p>
          <p className="text-green-100 text-xs" style={{ fontFamily: 'Open Sans' }}>Cash disbursed</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white">
          <p className="text-blue-100 text-sm mb-1" style={{ fontFamily: 'Open Sans' }}>Total Amount</p>
          <p className="text-3xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
            ₱ {releasedRecords.reduce((sum, r) => sum + parseFloat(r.amount.replace(/[₱,\s]/g, '')), 0).toLocaleString()}
          </p>
          <p className="text-blue-100 text-xs" style={{ fontFamily: 'Open Sans' }}>Total disbursed</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-5 text-white">
          <p className="text-purple-100 text-sm mb-1" style={{ fontFamily: 'Open Sans' }}>Available Records</p>
          <p className="text-3xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
            {filteredRecords.length}
          </p>
          <p className="text-purple-100 text-xs" style={{ fontFamily: 'Open Sans' }}>
            {searchQuery ? 'Filtered results' : 'All records'}
          </p>
        </div>
      </div>

      {/* Main Verification Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-sm border-2 border-[#ced4da] p-6"
      >
        {/* Input and Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-6">
          {/* QR Input Field */}
          <div className="flex-1 min-w-[300px]">
            <input
              type="text"
              placeholder="EA-000001"
              value={inputRef}
              onChange={(e) => setInputRef(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full px-5 py-3.5 border border-[#d1d5db] rounded-2xl text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              style={{ fontFamily: 'Open Sans' }}
            />
          </div>

          {/* Verify Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleVerify}
            className="bg-[#1e3c72] text-white px-8 py-3.5 rounded-lg hover:bg-[#152d5a] transition-colors text-[16px]"
            style={{ fontFamily: 'Poppins', fontWeight: 700 }}
          >
            Verify
          </motion.button>

          {/* Simulate Scan Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSimulateScan}
            disabled={isScanning}
            className="bg-[#808080] text-white px-6 py-3.5 rounded-lg hover:bg-[#6b7280] transition-colors text-[16px] flex items-center gap-2 disabled:opacity-50"
            style={{ fontFamily: 'Poppins', fontWeight: 700 }}
          >
            <Scan className="w-5 h-5" />
            {isScanning ? 'Scanning...' : 'Simulate Scan'}
          </motion.button>
        </div>

        {/* Verification Result */}
        <AnimatePresence mode="wait">
          {verifiedData && !error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6 p-5 bg-gradient-to-r from-[#f0f9ff] to-[#e0f2fe] rounded-xl border-l-4 border-[#3b82f6]"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  {getStatusIcon(verifiedData.status)}
                </div>
                <div className="flex-1">
                  <p className="text-[13px] mb-2" style={{ fontFamily: 'Open Sans', fontStyle: 'italic' }}>
                    <span className="font-bold text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                      {verifiedData.name} ({verifiedData.ref})
                    </span>
                  </p>
                  <p className="text-[13px] text-[#4b5563]" style={{ fontFamily: 'Open Sans', fontStyle: 'italic' }}>
                    Barangay: {verifiedData.barangay} • Program: {verifiedData.program} • Status: {verifiedData.status}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <div className="text-[13px]">
                      <span className="text-[#6b7280]" style={{ fontFamily: 'Open Sans' }}>Amount: </span>
                      <span className="font-semibold text-[#1f2937]" style={{ fontFamily: 'Poppins' }}>
                        {verifiedData.amount}
                      </span>
                    </div>
                    <div className="text-[13px]">
                      <span className="text-[#6b7280]" style={{ fontFamily: 'Open Sans' }}>Released: </span>
                      <span className="text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                        {verifiedData.date}
                      </span>
                    </div>
                    {verifiedData.releasedBy && (
                      <div className="text-[13px]">
                        <span className="text-[#6b7280]" style={{ fontFamily: 'Open Sans' }}>Released By: </span>
                        <span className="text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                          {verifiedData.releasedBy}
                        </span>
                      </div>
                    )}
                    <div>
                      <span className={`px-3 py-1 rounded-full text-[12px] border ${getStatusColor(verifiedData.status)}`} style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                        {verifiedData.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6 p-5 bg-[#fee2e2] rounded-xl border-l-4 border-[#ef4444]"
            >
              <div className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-[#dc2626] flex-shrink-0" />
                <div>
                  <p className="text-[14px] text-[#991b1b]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Record Not Found
                  </p>
                  <p className="text-[13px] text-[#7f1d1d] mt-1" style={{ fontFamily: 'Open Sans' }}>
                    The reference number "{inputRef}" does not exist in the database. Please verify and try again.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Released Cash Applicants List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-sm p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-[#1f2937] text-lg mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
              Released Cash Applicants
            </h3>
            <p className="text-[#6b7280] text-[13px]" style={{ fontFamily: 'Open Sans' }}>
              Browse and select applicants who have already received cash
            </p>
          </div>
          <div className="flex items-center gap-2 text-[#6b7280]">
            <Users className="w-5 h-5" />
            <span className="text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
              {releasedRecords.length} Total
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-4 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280]" />
          <input
            type="text"
            placeholder="Search by ref, name, barangay, or program..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-[#d1d5db] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-[13px]"
            style={{ fontFamily: 'Open Sans' }}
          />
        </div>

        {/* Records Table */}
        {filteredRecords.length > 0 ? (
          <div className="overflow-x-auto rounded-lg border border-[#e5e7eb]">
            <table className="w-full">
              <thead className="bg-[#f9fafb] border-b border-[#e5e7eb]">
                <tr>
                  <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Reference
                  </th>
                  <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Barangay
                  </th>
                  <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Program
                  </th>
                  <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Released By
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
                {filteredRecords.map((record, index) => (
                  <motion.tr
                    key={record.ref + index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className="border-b border-[#e5e7eb] hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-blue-500" />
                        <span className="font-semibold">{record.ref}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                      {record.name}
                    </td>
                    <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                      {record.barangay}
                    </td>
                    <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                      {record.program}
                    </td>
                    <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                      <span className="font-semibold text-green-600">{record.amount}</span>
                    </td>
                    <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                      {record.releasedBy}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[12px] border ${getStatusColor(record.status)}`} style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                        {record.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSelectRecord(record)}
                        className="px-4 py-1.5 bg-[#1e3c72] text-white rounded-md text-[12px] hover:bg-[#152d5a] transition-colors flex items-center gap-2"
                        style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                      >
                        <Eye className="w-4 h-4" />
                        Verify
                      </motion.button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 text-[#6b7280]">
            <FileText className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-lg mb-2" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
              {searchQuery ? 'No matching records found' : 'No released records available'}
            </p>
            <p className="text-sm" style={{ fontFamily: 'Open Sans' }}>
              {searchQuery ? 'Try adjusting your search query' : 'Complete cash releases in Venue & Queue to see records here'}
            </p>
          </div>
        )}
      </motion.div>

      {/* Instructions Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-sm p-6 border border-[#e5e7eb]"
      >
        <h3 className="text-[#1f2937] text-lg mb-4" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          How to Use QR Verification
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 bg-[#1e3c72] text-white rounded-full flex items-center justify-center" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
              1
            </div>
            <div>
              <h4 className="text-[#1f2937] mb-1" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                Browse or Scan
              </h4>
              <p className="text-[13px] text-[#6b7280]" style={{ fontFamily: 'Open Sans' }}>
                Select from the list below or use "Simulate Scan" to scan a QR code
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 bg-[#1e3c72] text-white rounded-full flex items-center justify-center" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
              2
            </div>
            <div>
              <h4 className="text-[#1f2937] mb-1" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                Click Verify
              </h4>
              <p className="text-[13px] text-[#6b7280]" style={{ fontFamily: 'Open Sans' }}>
                Click "Verify" button on any record to load their complete information
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 bg-[#1e3c72] text-white rounded-full flex items-center justify-center" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
              3
            </div>
            <div>
              <h4 className="text-[#1f2937] mb-1" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                Review Details
              </h4>
              <p className="text-[13px] text-[#6b7280]" style={{ fontFamily: 'Open Sans' }}>
                Confirm beneficiary information, amount, and who released the cash
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
