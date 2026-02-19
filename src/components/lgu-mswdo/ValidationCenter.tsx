import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  ChevronDown, 
  FolderOpen, 
  X, 
  Users, 
  FileText,
  Calendar,
  Eye,
  AlertCircle,
  Package,
  MapPin,
  Phone,
  Mail,
  Image as ImageIcon
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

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

interface ValidationCenterProps {
  importedLists: ImportedList[];
  onValidateApplicant: (listId: string, applicantId: string, status: 'Approved' | 'Rejected', rejectionReason?: string) => void;
}

export function ValidationCenter({ importedLists, onValidateApplicant }: ValidationCenterProps) {
  const [selectedList, setSelectedList] = useState<ImportedList | null>(null);
  const [filterStatus, setFilterStatus] = useState<'All' | 'Pending' | 'Approved' | 'Rejected'>('All');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [applicantToReject, setApplicantToReject] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  // Auto-sync selectedList with importedLists when data changes
  useEffect(() => {
    if (selectedList) {
      const updatedList = importedLists.find(list => list.id === selectedList.id);
      if (updatedList) {
        setSelectedList(updatedList);
      }
    }
  }, [importedLists]);

  // Auto-sync selectedApplicant with updated data
  useEffect(() => {
    if (selectedApplicant && selectedList) {
      const updatedApplicant = selectedList.applicants.find(app => app.id === selectedApplicant.id);
      if (updatedApplicant) {
        setSelectedApplicant(updatedApplicant);
      }
    }
  }, [selectedList]);

  const handleOpenList = (list: ImportedList) => {
    setSelectedList(list);
  };

  const handleCloseList = () => {
    setSelectedList(null);
  };

  const handleViewDetails = (applicant: Applicant) => {
    setSelectedApplicant(applicant);
  };

  const handleCloseDetails = () => {
    setSelectedApplicant(null);
  };

  const handleApprove = (applicantId: string) => {
    if (selectedList) {
      onValidateApplicant(selectedList.id, applicantId, 'Approved');
      toast.success('Applicant approved successfully!');
      // Close detail modal if open
      if (selectedApplicant?.id === applicantId) {
        setSelectedApplicant(null);
      }
    }
  };

  const handleInitiateReject = (applicantId: string) => {
    setApplicantToReject(applicantId);
    setShowRejectModal(true);
    setRejectionReason('');
  };

  const handleConfirmReject = () => {
    if (!rejectionReason.trim()) {
      toast.error('Please provide a reason for rejection');
      return;
    }

    if (selectedList && applicantToReject) {
      onValidateApplicant(selectedList.id, applicantToReject, 'Rejected', rejectionReason);
      toast.error('Applicant rejected', {
        description: 'Application has been moved to Feedback/Returned',
      });
      
      // Close modals
      setShowRejectModal(false);
      setApplicantToReject(null);
      setRejectionReason('');
      
      // Close detail modal if open
      if (selectedApplicant?.id === applicantToReject) {
        setSelectedApplicant(null);
      }
    }
  };

  const handleCancelReject = () => {
    setShowRejectModal(false);
    setApplicantToReject(null);
    setRejectionReason('');
  };

  const getStatusColor = (status: Applicant['status']) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Approved':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Rejected':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getProgressPercentage = (list: ImportedList) => {
    return Math.round((list.validatedCount / list.totalApplicants) * 100);
  };

  const filteredApplicants = selectedList 
    ? selectedList.applicants.filter(app => 
        filterStatus === 'All' || app.status === filterStatus
      )
    : [];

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
              Validation Center
            </h1>
            <p 
              className="text-[#4b5563]"
              style={{ 
                fontFamily: 'Poppins',
                fontSize: '16px',
                lineHeight: '24px'
              }}
            >
              Validate imported applicant lists and approve or reject individual beneficiaries
            </p>
          </div>

          {/* Summary Stats */}
          {importedLists.length > 0 && (
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-blue-900" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Total Lists
                  </span>
                </div>
                <p className="text-2xl text-blue-900" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                  {importedLists.length}
                </p>
              </div>
              
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  <span className="text-sm text-purple-900" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Total Applicants
                  </span>
                </div>
                <p className="text-2xl text-purple-900" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                  {importedLists.reduce((sum, list) => sum + list.totalApplicants, 0)}
                </p>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-green-900" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Validated
                  </span>
                </div>
                <p className="text-2xl text-green-900" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                  {importedLists.reduce((sum, list) => sum + list.validatedCount, 0)}
                </p>
              </div>
            </div>
          )}

          {/* Imported Lists Table */}
          {importedLists.length > 0 ? (
            <div className="border border-black/50 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-[#f3f4f6]">
                  <tr>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      List ID
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Barangay
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Total Applicants
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Validated
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Progress
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Date Imported
                    </th>
                    <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {importedLists.map((list, index) => {
                    const progress = getProgressPercentage(list);
                    return (
                      <motion.tr
                        key={list.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-t border-[#e5e7eb] hover:bg-gray-50 cursor-pointer"
                        onClick={() => handleOpenList(list)}
                      >
                        <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-blue-500" />
                            <span className="font-semibold">{list.id}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                          {list.barangay}
                        </td>
                        <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-gray-400" />
                            <span>{list.totalApplicants}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                          <span className="font-semibold text-green-600">{list.validatedCount}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 w-24">
                              <div 
                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                            <span className="text-xs text-gray-600" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                              {progress}%
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span>{list.dateImported}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenList(list);
                            }}
                            className="bg-[#1e3c72] text-white px-4 py-2 rounded-lg text-xs flex items-center gap-2"
                            style={{ fontFamily: 'Poppins', fontWeight: 700 }}
                          >
                            <FolderOpen className="w-4 h-4" />
                            Validate
                          </motion.button>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-16">
              <Package className="w-20 h-20 mx-auto mb-4 text-gray-300" />
              <p className="text-[#6b7280] mb-2" style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '18px' }}>
                No Imported Lists Yet
              </p>
              <p className="text-[#9ca3af] text-sm" style={{ fontFamily: 'Poppins' }}>
                Import lists from the Received Lists page to begin validation
              </p>
            </div>
          )}
        </div>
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
                <div className="p-6 bg-gradient-to-r from-[#1e3c72] to-[#2a5298] text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                          {selectedList.barangay} - Validation
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-blue-100">
                          <span className="flex items-center gap-1">
                            <FileText className="w-4 h-4" />
                            {selectedList.id}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            Imported: {selectedList.dateImported}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {selectedList.totalApplicants} Applicants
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

                  {/* Progress Bar */}
                  <div className="mt-4 p-4 bg-white/10 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Validation Progress</span>
                      <span className="text-sm font-semibold">
                        {selectedList.validatedCount} / {selectedList.totalApplicants} ({getProgressPercentage(selectedList)}%)
                      </span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-3">
                      <div 
                        className="bg-white h-3 rounded-full transition-all duration-300"
                        style={{ width: `${getProgressPercentage(selectedList)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Filter Bar */}
                <div className="px-6 py-4 border-b border-[#e5e7eb] bg-gray-50">
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-600" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Filter by Status:
                    </span>
                    <div className="relative">
                      <button
                        onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                        className="px-4 py-2 border border-[#d1d5db] rounded-lg bg-white text-left flex items-center justify-between gap-4 text-sm min-w-[140px]"
                        style={{ fontFamily: 'Open Sans' }}
                      >
                        <span>{filterStatus}</span>
                        <ChevronDown className="w-4 h-4" />
                      </button>
                      {showFilterDropdown && (
                        <div className="absolute top-full mt-2 min-w-[140px] bg-white border border-[#d1d5db] rounded-lg shadow-lg z-10 overflow-hidden">
                          {(['All', 'Pending', 'Approved', 'Rejected'] as const).map((status) => (
                            <button
                              key={status}
                              onClick={() => {
                                setFilterStatus(status);
                                setShowFilterDropdown(false);
                              }}
                              className="w-full px-4 py-2 text-left hover:bg-gray-50 text-sm"
                              style={{ fontFamily: 'Open Sans' }}
                            >
                              {status}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Applicants Table */}
                <div className="p-6 max-h-[50vh] overflow-y-auto">
                  <div className="overflow-x-auto rounded-lg border border-[#e5e7eb]">
                    <table className="w-full">
                      <thead className="bg-[#f9fafb] border-b border-[#e5e7eb] sticky top-0">
                        <tr>
                          <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            ID
                          </th>
                          <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Name
                          </th>
                          <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Assistance Type
                          </th>
                          <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Date Applied
                          </th>
                          <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-[13px] text-[#374151]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredApplicants.map((applicant, index) => (
                          <motion.tr
                            key={applicant.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.03 }}
                            className="border-b border-[#e5e7eb] hover:bg-gray-50 transition-colors"
                          >
                            <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                              {applicant.id}
                            </td>
                            <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                              {applicant.name}
                            </td>
                            <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                              {applicant.assistanceType}
                            </td>
                            <td className="px-6 py-4 text-[13px] text-[#1f2937]" style={{ fontFamily: 'Open Sans' }}>
                              {applicant.dateApplied}
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-[12px] border ${getStatusColor(applicant.status)}`} style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                                {applicant.status}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex gap-2">
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => handleViewDetails(applicant)}
                                  className="px-3 py-1.5 bg-blue-600 text-white rounded-md text-[12px] hover:bg-blue-700 transition-colors flex items-center gap-1"
                                  style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                                >
                                  <Eye className="w-3 h-3" />
                                  View
                                </motion.button>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {filteredApplicants.length === 0 && (
                    <div className="text-center py-12 text-[#6b7280]">
                      <AlertCircle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p style={{ fontFamily: 'Poppins' }}>No applicants found with status: {filterStatus}</p>
                    </div>
                  )}
                </div>

                {/* Modal Footer */}
                <div className="p-6 border-t border-[#e5e7eb] bg-gray-50 flex justify-between items-center">
                  <div className="text-sm text-gray-600" style={{ fontFamily: 'Poppins' }}>
                    <span className="font-semibold">{selectedList.validatedCount}</span> of <span className="font-semibold">{selectedList.totalApplicants}</span> validated
                  </div>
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

      {/* Applicant Detail Modal */}
      <AnimatePresence>
        {selectedApplicant && (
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
                <div className="p-6 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                        Applicant Details
                      </h3>
                      <p className="text-sm text-blue-100">Review applicant information and validate</p>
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
                  {/* Status Badge */}
                  <div className="mb-6">
                    <span className={`inline-block px-4 py-2 rounded-full text-sm border ${getStatusColor(selectedApplicant.status)}`} style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      Status: {selectedApplicant.status}
                    </span>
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
                        <p className="text-sm text-gray-500" style={{ fontFamily: 'Poppins' }}>Date Applied</p>
                        <p className="text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>{selectedApplicant.dateApplied}</p>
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

                  {/* Rejection Reason (if rejected) */}
                  {selectedApplicant.status === 'Rejected' && selectedApplicant.rejectionReason && (
                    <div className="mb-6">
                      <h4 className="text-lg mb-4 text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                        Rejection Reason
                      </h4>
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <p className="text-red-900" style={{ fontFamily: 'Poppins' }}>
                          {selectedApplicant.rejectionReason}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-[#e5e7eb] bg-gray-50">
                  {selectedApplicant.status === 'Pending' ? (
                    <div className="flex gap-3 justify-end">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleInitiateReject(selectedApplicant.id)}
                        className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
                        style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                      >
                        <XCircle className="w-5 h-5" />
                        Reject Application
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleApprove(selectedApplicant.id)}
                        className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                        style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                      >
                        <CheckCircle className="w-5 h-5" />
                        Approve Application
                      </motion.button>
                    </div>
                  ) : (
                    <div className="flex justify-end">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleCloseDetails}
                        className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                        style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                      >
                        Close
                      </motion.button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Rejection Reason Modal */}
      <AnimatePresence>
        {showRejectModal && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]"
              onClick={handleCancelReject}
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.2 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-[81]"
            >
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="p-6 bg-red-600 text-white">
                  <div className="flex items-center gap-3">
                    <XCircle className="w-6 h-6" />
                    <h3 className="text-lg" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                      Reject Application
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-700 mb-4" style={{ fontFamily: 'Poppins' }}>
                    Please provide a reason for rejecting this application. This will be sent back to the barangay.
                  </p>
                  <textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Enter rejection reason..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
                    rows={4}
                    style={{ fontFamily: 'Poppins' }}
                  />
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-200 bg-gray-50 flex gap-3 justify-end">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCancelReject}
                    className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                    style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleConfirmReject}
                    className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                  >
                    Confirm Rejection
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