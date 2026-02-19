import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Download, 
  Calendar, 
  TrendingUp,
  Users,
  CheckCircle,
  XCircle,
  Clock,
  BarChart3,
  PieChart,
  Activity,
  ChevronDown,
  AlertCircle,
  Loader2,
  X,
  Printer,
  FileSpreadsheet,
  Image as ImageIcon
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ProgramData {
  program: string;
  totalSubmissions: number;
  approved: number;
  rejected: number;
  approvalRate: number;
}

interface DemographicData {
  ageGroup: string;
  male: number;
  female: number;
  total: number;
}

interface FinancialData {
  program: string;
  budgetAllocated: number;
  amountDisbursed: number;
  beneficiaries: number;
  avgPerBeneficiary: number;
}

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  reportType: string;
}

function DownloadModal({ isOpen, onClose, reportType }: DownloadModalProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadFormat, setDownloadFormat] = useState<'pdf' | 'csv' | 'png' | null>(null);

  const handleDownload = async (format: 'pdf' | 'csv' | 'png') => {
    setDownloadFormat(format);
    setIsDownloading(true);
    
    // Simulate download
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsDownloading(false);
    setDownloadFormat(null);
    
    toast.success('Download Complete', {
      description: `Report downloaded as ${format.toUpperCase()}`,
    });
    
    onClose();
  };

  const getReportTypeName = () => {
    switch (reportType) {
      case 'application-status':
        return 'Application Status Summary';
      case 'beneficiary-demographics':
        return 'Beneficiary Demographics';
      case 'program-effectiveness':
        return 'Program Effectiveness';
      case 'financial-summary':
        return 'Financial Summary';
      default:
        return 'Report';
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
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-[101]"
          >
            <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="p-6 bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Download className="w-6 h-6" />
                    <h3 className="text-lg">Download Report</h3>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-[#6b7280] mb-4">
                  Download <span className="font-medium text-[#111827]">{getReportTypeName()}</span> in your preferred format:
                </p>

                <div className="space-y-3">
                  <motion.button
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleDownload('pdf')}
                    disabled={isDownloading}
                    className="w-full p-4 border-2 border-[#e5e7eb] rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all flex items-center justify-between group disabled:opacity-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                        <FileText className="w-5 h-5 text-red-600" />
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-[#111827]">PDF Document</p>
                        <p className="text-sm text-[#6b7280]">Best for printing and official submission</p>
                      </div>
                    </div>
                    {isDownloading && downloadFormat === 'pdf' ? (
                      <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
                    ) : (
                      <Download className="w-5 h-5 text-[#6b7280] group-hover:text-blue-500 transition-colors" />
                    )}
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleDownload('csv')}
                    disabled={isDownloading}
                    className="w-full p-4 border-2 border-[#e5e7eb] rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all flex items-center justify-between group disabled:opacity-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                        <FileSpreadsheet className="w-5 h-5 text-green-600" />
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-[#111827]">CSV Spreadsheet</p>
                        <p className="text-sm text-[#6b7280]">Raw data for Excel analysis</p>
                      </div>
                    </div>
                    {isDownloading && downloadFormat === 'csv' ? (
                      <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
                    ) : (
                      <Download className="w-5 h-5 text-[#6b7280] group-hover:text-blue-500 transition-colors" />
                    )}
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleDownload('png')}
                    disabled={isDownloading}
                    className="w-full p-4 border-2 border-[#e5e7eb] rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all flex items-center justify-between group disabled:opacity-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                        <ImageIcon className="w-5 h-5 text-purple-600" />
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-[#111827]">PNG Image</p>
                        <p className="text-sm text-[#6b7280]">High quality image format</p>
                      </div>
                    </div>
                    {isDownloading && downloadFormat === 'png' ? (
                      <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
                    ) : (
                      <Download className="w-5 h-5 text-[#6b7280] group-hover:text-blue-500 transition-colors" />
                    )}
                  </motion.button>
                </div>

                {isDownloading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-3"
                  >
                    <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                    <p className="text-sm text-blue-800">Preparing your download...</p>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function ReportsPage() {
  const [reportType, setReportType] = useState('application-status');
  const [startDate, setStartDate] = useState('2025-02-12');
  const [endDate, setEndDate] = useState('2025-10-20');
  const [showReport, setShowReport] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  const programData: ProgramData[] = [
    {
      program: 'STUDENT CASH ASSISTANCE',
      totalSubmissions: 120,
      approved: 105,
      rejected: 15,
      approvalRate: 87.5
    },
    {
      program: 'SENIOR CITIZEN AID',
      totalSubmissions: 80,
      approved: 78,
      rejected: 2,
      approvalRate: 97.5
    },
    {
      program: 'DISASTER RELIEF AID',
      totalSubmissions: 47,
      approved: 45,
      rejected: 2,
      approvalRate: 95.7
    },
    {
      program: 'MEDICAL ASSISTANCE',
      totalSubmissions: 156,
      approved: 142,
      rejected: 14,
      approvalRate: 91.0
    },
    {
      program: 'FARMER ASSISTANCE',
      totalSubmissions: 93,
      approved: 88,
      rejected: 5,
      approvalRate: 94.6
    }
  ];

  const demographicData: DemographicData[] = [
    { ageGroup: '18-25 years', male: 45, female: 52, total: 97 },
    { ageGroup: '26-35 years', male: 68, female: 71, total: 139 },
    { ageGroup: '36-45 years', male: 54, female: 49, total: 103 },
    { ageGroup: '46-55 years', male: 42, female: 38, total: 80 },
    { ageGroup: '56-65 years', male: 31, female: 28, total: 59 },
    { ageGroup: '65+ years', male: 18, female: 22, total: 40 },
  ];

  const financialData: FinancialData[] = [
    {
      program: 'STUDENT CASH ASSISTANCE',
      budgetAllocated: 525000,
      amountDisbursed: 472500,
      beneficiaries: 105,
      avgPerBeneficiary: 4500
    },
    {
      program: 'SENIOR CITIZEN AID',
      budgetAllocated: 312000,
      amountDisbursed: 312000,
      beneficiaries: 78,
      avgPerBeneficiary: 4000
    },
    {
      program: 'DISASTER RELIEF AID',
      budgetAllocated: 337500,
      amountDisbursed: 337500,
      beneficiaries: 45,
      avgPerBeneficiary: 7500
    },
    {
      program: 'MEDICAL ASSISTANCE',
      budgetAllocated: 1420000,
      amountDisbursed: 1278000,
      beneficiaries: 142,
      avgPerBeneficiary: 9000
    },
    {
      program: 'FARMER ASSISTANCE',
      budgetAllocated: 528000,
      amountDisbursed: 528000,
      beneficiaries: 88,
      avgPerBeneficiary: 6000
    }
  ];

  const summaryStats = {
    totalApplications: programData.reduce((sum, p) => sum + p.totalSubmissions, 0),
    pendingValidation: 89,
    approved: programData.reduce((sum, p) => sum + p.approved, 0),
    rejected: programData.reduce((sum, p) => sum + p.rejected, 0)
  };

  const validationMetrics = {
    avgProcessingTime: '2.5 Days',
    returnedForCorrection: '5.0%',
    staffValidatorCount: 3,
    avgApprovalRate: (programData.reduce((sum, p) => sum + p.approvalRate, 0) / programData.length).toFixed(1) + '%'
  };

  const financialSummary = {
    totalBudget: financialData.reduce((sum, f) => sum + f.budgetAllocated, 0),
    totalDisbursed: financialData.reduce((sum, f) => sum + f.amountDisbursed, 0),
    totalBeneficiaries: financialData.reduce((sum, f) => sum + f.beneficiaries, 0),
    utilizationRate: ((financialData.reduce((sum, f) => sum + f.amountDisbursed, 0) / financialData.reduce((sum, f) => sum + f.budgetAllocated, 0)) * 100).toFixed(1)
  };

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsGenerating(false);
    setShowReport(true);
    toast.success('Report Generated', {
      description: 'Your report has been generated successfully',
    });
  };

  const handlePrint = () => {
    window.print();
    toast.success('Print Dialog Opened', {
      description: 'Preparing report for printing...',
    });
  };

  const getReportTitle = () => {
    switch (reportType) {
      case 'application-status':
        return 'Application Status Summary Report';
      case 'beneficiary-demographics':
        return 'Beneficiary Demographics Report';
      case 'program-effectiveness':
        return 'Program Effectiveness Analysis';
      case 'financial-summary':
        return 'Financial Summary Report';
      default:
        return 'Report';
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 mt-16">
      {/* Header */}
      <div className="bg-white rounded-xl border border-[#e5e7eb] p-6 shadow-sm">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-[#1f2937] text-2xl mb-2 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              Reports & Analytics Generator
            </h1>
            <p className="text-[#6b7280] text-sm">
              Generate official reports for internal assessment and submission to the LGU/MSWDO
            </p>
          </div>
        </div>

        {/* Report Configuration */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm text-[#6b7280] mb-2">Report Type</label>
            <div className="relative">
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full px-4 py-3 pr-10 border border-[#e5e7eb] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="application-status">Application Status and Summary</option>
                <option value="beneficiary-demographics">Beneficiary Demographics</option>
                <option value="program-effectiveness">Program Effectiveness</option>
                <option value="financial-summary">Financial Summary</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280] pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm text-[#6b7280] mb-2">Start Date</label>
            <div className="relative">
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-3 border border-[#e5e7eb] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280] pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm text-[#6b7280] mb-2">End Date</label>
            <div className="relative">
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-4 py-3 border border-[#e5e7eb] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280] pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="mt-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGenerateReport}
            disabled={isGenerating}
            className="w-full md:w-auto px-8 py-3 bg-[#1e3c72] text-white rounded-lg hover:bg-[#152d5a] transition-colors flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Report...
              </>
            ) : (
              <>
                <FileText className="w-5 h-5" />
                Generate Report
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Generated Report */}
      {showReport && (
        <>
          {/* Report Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl border border-[#e5e7eb] p-6 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-[#111827] text-xl mb-2">
                  {getReportTitle()} (Q2 2024)
                </h2>
                <p className="text-sm text-[#6b7280]">
                  Report generated for Barangay San Pascual covering from {new Date(startDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}, to {new Date(endDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePrint}
                  className="p-2 border border-[#e5e7eb] rounded-lg hover:bg-gray-50 transition-colors"
                  title="Print Report"
                >
                  <Printer className="w-5 h-5 text-[#6b7280]" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setDownloadModalOpen(true)}
                  className="p-2 border border-[#e5e7eb] rounded-lg hover:bg-gray-50 transition-colors"
                  title="Download Report"
                >
                  <Download className="w-5 h-5 text-[#6b7280]" />
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Conditional Report Content Based on Report Type */}
          {reportType === 'application-status' && (
            <>
              {/* Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-blue-100 text-sm mb-1">Total Applications (Filed)</p>
                      <p className="text-4xl">{summaryStats.totalApplications.toLocaleString()}</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-blue-100 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>+12% from last quarter</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-orange-100 text-sm mb-1">Currently Pending Validation</p>
                      <p className="text-4xl">{summaryStats.pendingValidation}</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-orange-100 text-sm">
                    <Activity className="w-4 h-4" />
                    <span>Avg. wait time: 2.5 days</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-green-100 text-sm mb-1">Validated and Approved</p>
                      <p className="text-4xl">{summaryStats.approved}</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-green-100 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>92.8% approval rate</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-red-100 text-sm mb-1">Rejected Applications (Flagged)</p>
                      <p className="text-4xl">{summaryStats.rejected}</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <XCircle className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-red-100 text-sm">
                    <Activity className="w-4 h-4" />
                    <span>7.2% rejection rate</span>
                  </div>
                </motion.div>
              </div>

              {/* Breakdown by Aid Program */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-xl border border-[#e5e7eb] shadow-sm overflow-hidden"
              >
                <div className="p-6 border-b border-[#e5e7eb] bg-gradient-to-r from-purple-50 to-pink-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center">
                      <PieChart className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-[#111827]">Breakdown by Aid Program</h2>
                      <p className="text-sm text-[#6b7280]">Performance metrics across all assistance programs</p>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-[#f9fafb]">
                      <tr>
                        <th className="text-left px-6 py-4 text-xs text-[#6b7280] uppercase">Aid Program</th>
                        <th className="text-center px-6 py-4 text-xs text-[#6b7280] uppercase">Total Submissions</th>
                        <th className="text-center px-6 py-4 text-xs text-[#6b7280] uppercase">Approved</th>
                        <th className="text-center px-6 py-4 text-xs text-[#6b7280] uppercase">Rejected</th>
                        <th className="text-center px-6 py-4 text-xs text-[#6b7280] uppercase">Approval Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {programData.map((program, index) => (
                        <motion.tr
                          key={program.program}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 + index * 0.1 }}
                          className="border-t border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors"
                        >
                          <td className="px-6 py-4 text-sm text-[#111827]">{program.program}</td>
                          <td className="px-6 py-4 text-sm text-center text-[#111827]">{program.totalSubmissions}</td>
                          <td className="px-6 py-4 text-center">
                            <span className="inline-flex items-center gap-1 text-sm text-green-700">
                              <CheckCircle className="w-4 h-4" />
                              {program.approved}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span className="inline-flex items-center gap-1 text-sm text-red-700">
                              <XCircle className="w-4 h-4" />
                              {program.rejected}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <div className="flex-1 max-w-[100px] bg-gray-200 rounded-full h-2 overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${program.approvalRate}%` }}
                                  transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                                  className="bg-green-500 h-full rounded-full"
                                />
                              </div>
                              <span className="text-sm text-[#111827] min-w-[50px]">{program.approvalRate}%</span>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>

              {/* Validation Efficiency Metrics */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                className="bg-white rounded-xl border border-[#e5e7eb] shadow-sm overflow-hidden"
              >
                <div className="p-6 border-b border-[#e5e7eb] bg-gradient-to-r from-cyan-50 to-blue-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500 flex items-center justify-center">
                      <Activity className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-[#111827]">Validation Efficiency Metrics</h2>
                      <p className="text-sm text-[#6b7280]">Key performance indicators for validation process</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.2 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-[#6b7280]">Average Processing Time</p>
                        <p className="text-2xl text-[#111827] mt-1">{validationMetrics.avgProcessingTime}</p>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.3 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <AlertCircle className="w-6 h-6 text-orange-600" />
                      </div>
                      <div>
                        <p className="text-sm text-[#6b7280]">Returned for Correction</p>
                        <p className="text-2xl text-[#111827] mt-1">{validationMetrics.returnedForCorrection}</p>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.4 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Users className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-[#6b7280]">Staff Validator Count</p>
                        <p className="text-2xl text-[#111827] mt-1">{validationMetrics.staffValidatorCount}</p>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.5 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm text-[#6b7280]">Average Approval Rate</p>
                        <p className="text-2xl text-[#111827] mt-1">{validationMetrics.avgApprovalRate}</p>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </>
          )}

          {reportType === 'beneficiary-demographics' && (
            <>
              {/* Demographics Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl p-6 text-white shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-indigo-100 text-sm mb-1">Total Beneficiaries</p>
                      <p className="text-4xl">{demographicData.reduce((sum, d) => sum + d.total, 0)}</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-indigo-100 text-sm">
                    <Activity className="w-4 h-4" />
                    <span>Across all age groups</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl p-6 text-white shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-pink-100 text-sm mb-1">Male Beneficiaries</p>
                      <p className="text-4xl">{demographicData.reduce((sum, d) => sum + d.male, 0)}</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-pink-100 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>{((demographicData.reduce((sum, d) => sum + d.male, 0) / demographicData.reduce((sum, d) => sum + d.total, 0)) * 100).toFixed(1)}% of total</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-purple-100 text-sm mb-1">Female Beneficiaries</p>
                      <p className="text-4xl">{demographicData.reduce((sum, d) => sum + d.female, 0)}</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-purple-100 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>{((demographicData.reduce((sum, d) => sum + d.female, 0) / demographicData.reduce((sum, d) => sum + d.total, 0)) * 100).toFixed(1)}% of total</span>
                  </div>
                </motion.div>
              </div>

              {/* Demographics Table */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-xl border border-[#e5e7eb] shadow-sm overflow-hidden"
              >
                <div className="p-6 border-b border-[#e5e7eb] bg-gradient-to-r from-violet-50 to-purple-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-violet-500 flex items-center justify-center">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-[#111827]">Beneficiary Demographics by Age Group</h2>
                      <p className="text-sm text-[#6b7280]">Gender distribution across age brackets</p>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-[#f9fafb]">
                      <tr>
                        <th className="text-left px-6 py-4 text-xs text-[#6b7280] uppercase">Age Group</th>
                        <th className="text-center px-6 py-4 text-xs text-[#6b7280] uppercase">Male</th>
                        <th className="text-center px-6 py-4 text-xs text-[#6b7280] uppercase">Female</th>
                        <th className="text-center px-6 py-4 text-xs text-[#6b7280] uppercase">Total</th>
                        <th className="text-center px-6 py-4 text-xs text-[#6b7280] uppercase">Percentage</th>
                      </tr>
                    </thead>
                    <tbody>
                      {demographicData.map((demo, index) => (
                        <motion.tr
                          key={demo.ageGroup}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + index * 0.1 }}
                          className="border-t border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors"
                        >
                          <td className="px-6 py-4 text-sm text-[#111827]">{demo.ageGroup}</td>
                          <td className="px-6 py-4 text-sm text-center text-blue-700">{demo.male}</td>
                          <td className="px-6 py-4 text-sm text-center text-pink-700">{demo.female}</td>
                          <td className="px-6 py-4 text-sm text-center text-[#111827] font-medium">{demo.total}</td>
                          <td className="px-6 py-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <div className="flex-1 max-w-[100px] bg-gray-200 rounded-full h-2 overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(demo.total / demographicData.reduce((sum, d) => sum + d.total, 0)) * 100}%` }}
                                  transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                                  className="bg-violet-500 h-full rounded-full"
                                />
                              </div>
                              <span className="text-sm text-[#111827] min-w-[50px]">
                                {((demo.total / demographicData.reduce((sum, d) => sum + d.total, 0)) * 100).toFixed(1)}%
                              </span>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            </>
          )}

          {reportType === 'program-effectiveness' && (
            <>
              {/* Program Effectiveness Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-emerald-100 text-sm mb-1">Overall Effectiveness</p>
                      <p className="text-4xl">{validationMetrics.avgApprovalRate}</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-100 text-sm">
                    <CheckCircle className="w-4 h-4" />
                    <span>Excellent performance</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl p-6 text-white shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-cyan-100 text-sm mb-1">Active Programs</p>
                      <p className="text-4xl">{programData.length}</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <Activity className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-cyan-100 text-sm">
                    <FileText className="w-4 h-4" />
                    <span>All programs operational</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-amber-100 text-sm mb-1">Total Reach</p>
                      <p className="text-4xl">{summaryStats.approved}</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-amber-100 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>Approved beneficiaries</span>
                  </div>
                </motion.div>
              </div>

              {/* Program Rankings */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-xl border border-[#e5e7eb] shadow-sm overflow-hidden"
              >
                <div className="p-6 border-b border-[#e5e7eb] bg-gradient-to-r from-green-50 to-emerald-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-[#111827]">Program Effectiveness Rankings</h2>
                      <p className="text-sm text-[#6b7280]">Ranked by approval rate and reach</p>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-[#f9fafb]">
                      <tr>
                        <th className="text-left px-6 py-4 text-xs text-[#6b7280] uppercase">Rank</th>
                        <th className="text-left px-6 py-4 text-xs text-[#6b7280] uppercase">Program</th>
                        <th className="text-center px-6 py-4 text-xs text-[#6b7280] uppercase">Approval Rate</th>
                        <th className="text-center px-6 py-4 text-xs text-[#6b7280] uppercase">Beneficiaries Served</th>
                        <th className="text-center px-6 py-4 text-xs text-[#6b7280] uppercase">Effectiveness Score</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...programData]
                        .sort((a, b) => b.approvalRate - a.approvalRate)
                        .map((program, index) => (
                          <motion.tr
                            key={program.program}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                            className="border-t border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors"
                          >
                            <td className="px-6 py-4">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                                index === 0 ? 'bg-yellow-100 text-yellow-700' :
                                index === 1 ? 'bg-gray-100 text-gray-700' :
                                index === 2 ? 'bg-orange-100 text-orange-700' :
                                'bg-blue-100 text-blue-700'
                              }`}>
                                {index + 1}
                              </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-[#111827]">{program.program}</td>
                            <td className="px-6 py-4 text-center">
                              <span className={`inline-flex items-center gap-1 text-sm ${
                                program.approvalRate >= 95 ? 'text-green-700' :
                                program.approvalRate >= 90 ? 'text-blue-700' :
                                'text-orange-700'
                              }`}>
                                <TrendingUp className="w-4 h-4" />
                                {program.approvalRate}%
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-center text-[#111827]">{program.approved}</td>
                            <td className="px-6 py-4 text-center">
                              <div className="flex items-center justify-center gap-2">
                                <div className="flex-1 max-w-[100px] bg-gray-200 rounded-full h-2 overflow-hidden">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${program.approvalRate}%` }}
                                    transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                                    className={`h-full rounded-full ${
                                      program.approvalRate >= 95 ? 'bg-green-500' :
                                      program.approvalRate >= 90 ? 'bg-blue-500' :
                                      'bg-orange-500'
                                    }`}
                                  />
                                </div>
                                <span className="text-sm text-[#111827] min-w-[60px]">
                                  {program.approvalRate >= 95 ? 'Excellent' :
                                   program.approvalRate >= 90 ? 'Very Good' :
                                   'Good'}
                                </span>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            </>
          )}

          {reportType === 'financial-summary' && (
            <>
              {/* Financial Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl p-6 text-white shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-teal-100 text-sm mb-1">Total Budget Allocated</p>
                      <p className="text-4xl">₱{(financialSummary.totalBudget / 1000000).toFixed(2)}M</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-teal-100 text-sm">
                    <Activity className="w-4 h-4" />
                    <span>Across all programs</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-blue-100 text-sm mb-1">Amount Disbursed</p>
                      <p className="text-4xl">₱{(financialSummary.totalDisbursed / 1000000).toFixed(2)}M</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-blue-100 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>{financialSummary.utilizationRate}% utilization</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl p-6 text-white shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-violet-100 text-sm mb-1">Total Beneficiaries</p>
                      <p className="text-4xl">{financialSummary.totalBeneficiaries}</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-violet-100 text-sm">
                    <Activity className="w-4 h-4" />
                    <span>Served across programs</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl p-6 text-white shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-rose-100 text-sm mb-1">Budget Remaining</p>
                      <p className="text-4xl">₱{((financialSummary.totalBudget - financialSummary.totalDisbursed) / 1000).toFixed(0)}K</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <AlertCircle className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-rose-100 text-sm">
                    <Activity className="w-4 h-4" />
                    <span>{(100 - parseFloat(financialSummary.utilizationRate)).toFixed(1)}% remaining</span>
                  </div>
                </motion.div>
              </div>

              {/* Financial Breakdown Table */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-xl border border-[#e5e7eb] shadow-sm overflow-hidden"
              >
                <div className="p-6 border-b border-[#e5e7eb] bg-gradient-to-r from-blue-50 to-cyan-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-[#111827]">Financial Breakdown by Program</h2>
                      <p className="text-sm text-[#6b7280]">Budget allocation and disbursement details</p>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-[#f9fafb]">
                      <tr>
                        <th className="text-left px-6 py-4 text-xs text-[#6b7280] uppercase">Program</th>
                        <th className="text-right px-6 py-4 text-xs text-[#6b7280] uppercase">Budget Allocated</th>
                        <th className="text-right px-6 py-4 text-xs text-[#6b7280] uppercase">Amount Disbursed</th>
                        <th className="text-center px-6 py-4 text-xs text-[#6b7280] uppercase">Beneficiaries</th>
                        <th className="text-right px-6 py-4 text-xs text-[#6b7280] uppercase">Avg per Beneficiary</th>
                        <th className="text-center px-6 py-4 text-xs text-[#6b7280] uppercase">Utilization</th>
                      </tr>
                    </thead>
                    <tbody>
                      {financialData.map((financial, index) => (
                        <motion.tr
                          key={financial.program}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 + index * 0.1 }}
                          className="border-t border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors"
                        >
                          <td className="px-6 py-4 text-sm text-[#111827]">{financial.program}</td>
                          <td className="px-6 py-4 text-sm text-right text-[#6b7280]">
                            ₱{financial.budgetAllocated.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 text-sm text-right text-green-700 font-medium">
                            ₱{financial.amountDisbursed.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 text-sm text-center text-[#111827]">{financial.beneficiaries}</td>
                          <td className="px-6 py-4 text-sm text-right text-blue-700">
                            ₱{financial.avgPerBeneficiary.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <div className="flex-1 max-w-[100px] bg-gray-200 rounded-full h-2 overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(financial.amountDisbursed / financial.budgetAllocated) * 100}%` }}
                                  transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                                  className="bg-blue-500 h-full rounded-full"
                                />
                              </div>
                              <span className="text-sm text-[#111827] min-w-[50px]">
                                {((financial.amountDisbursed / financial.budgetAllocated) * 100).toFixed(0)}%
                              </span>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-[#f9fafb] border-t-2 border-[#e5e7eb]">
                      <tr>
                        <td className="px-6 py-4 text-sm font-medium text-[#111827]">TOTAL</td>
                        <td className="px-6 py-4 text-sm text-right font-medium text-[#111827]">
                          ₱{financialSummary.totalBudget.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-sm text-right font-medium text-green-700">
                          ₱{financialSummary.totalDisbursed.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-sm text-center font-medium text-[#111827]">
                          {financialSummary.totalBeneficiaries}
                        </td>
                        <td className="px-6 py-4 text-sm text-right font-medium text-blue-700">
                          ₱{(financialSummary.totalDisbursed / financialSummary.totalBeneficiaries).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="text-sm font-medium text-[#111827]">{financialSummary.utilizationRate}%</span>
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </motion.div>
            </>
          )}

          {/* Download Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setDownloadModalOpen(true)}
              className="px-8 py-4 bg-[#1e3c72] text-white rounded-lg hover:bg-[#152d5a] transition-colors flex items-center justify-center gap-2 shadow-lg"
            >
              <Download className="w-5 h-5" />
              Download Report
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handlePrint}
              className="px-8 py-4 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 shadow-lg"
            >
              <Printer className="w-5 h-5" />
              Print Report
            </motion.button>
          </motion.div>
        </>
      )}

      {/* Download Modal */}
      <DownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
        reportType={reportType}
      />
    </div>
  );
}
