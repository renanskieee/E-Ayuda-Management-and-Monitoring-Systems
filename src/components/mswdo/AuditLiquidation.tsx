import { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Download, Clock } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function AuditLiquidation() {
  const [lastAction, setLastAction] = useState({
    action: 'generate_liquidation',
    timestamp: '10/21/2025, 9:44:46 PM',
  });

  const handleGenerateSummary = () => {
    toast.loading('Generating liquidation summary...');
    setTimeout(() => {
      toast.dismiss();
      const now = new Date();
      const timestamp = now.toLocaleString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      setLastAction({
        action: 'generate_liquidation',
        timestamp: timestamp,
      });
      toast.success('Liquidation summary generated successfully!', {
        description: 'Summary is ready for review',
      });
    }, 2000);
  };

  const handleViewAuditLog = () => {
    toast.info('Opening audit log...', {
      description: 'Loading all system activities',
    });
    setTimeout(() => {
      toast.dismiss();
      toast.success('Audit log loaded');
    }, 1500);
  };

  const handleDownloadPDF = () => {
    toast.loading('Generating PDF document...');
    setTimeout(() => {
      toast.dismiss();
      toast.success('PDF downloaded successfully!', {
        description: 'Liquidation report has been saved',
      });
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pt-32 pb-8">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-[#1f2937] text-2xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          Audit & Liquidation
        </h1>
        <p className="text-[#4b5563] text-[13px]" style={{ fontFamily: 'Open Sans' }}>
          Generate summaries and view audit trail for COA compliance
        </p>
      </div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-sm border border-[rgba(0,0,0,0.2)] p-6"
      >
        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-6">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGenerateSummary}
            className="bg-[#1e3c72] text-white px-6 py-3 rounded-lg hover:bg-[#152d5a] transition-colors text-[13px] flex items-center gap-2"
            style={{ fontFamily: 'Open Sans', fontWeight: 700 }}
          >
            <FileText className="w-4 h-4" />
            Generate Liquidation Summary
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleViewAuditLog}
            className="bg-[#808080] text-white px-6 py-3 rounded-lg hover:bg-[#6b7280] transition-colors text-[13px] flex items-center gap-2"
            style={{ fontFamily: 'Open Sans', fontWeight: 700 }}
          >
            <Clock className="w-4 h-4" />
            View Audit Log
          </motion.button>

          <div className="ml-auto flex items-center gap-2 text-[11px] text-black" style={{ fontFamily: 'Open Sans', fontStyle: 'italic' }}>
            <span className="text-[rgba(0,0,0,0.5)]">Last action:</span>
            <span>{lastAction.action} • {lastAction.timestamp}</span>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Total Disbursed */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white border border-[rgba(0,0,0,0.2)] rounded-lg p-6"
          >
            <p className="text-[13px] text-[rgba(0,0,0,0.5)] mb-2" style={{ fontFamily: 'Open Sans', fontWeight: 700 }}>
              Total Disbursed
            </p>
            <p className="text-[20px] text-[rgba(0,0,0,0.5)] mb-1" style={{ fontFamily: 'Open Sans', fontWeight: 700 }}>
              ₱ 4,500
            </p>
            <p className="text-[10px] text-[rgba(0,0,0,0.5)]" style={{ fontFamily: 'Noto Sans', fontWeight: 700 }}>
              3 beneficiaries
            </p>
          </motion.div>

          {/* Remaining Funds */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white border border-[rgba(0,0,0,0.2)] rounded-lg p-6"
          >
            <p className="text-[13px] text-[rgba(0,0,0,0.5)] mb-2" style={{ fontFamily: 'Open Sans', fontWeight: 700 }}>
              Remaining Funds
            </p>
            <p className="text-[20px] text-[rgba(0,0,0,0.5)] mb-1" style={{ fontFamily: 'Open Sans', fontWeight: 700 }}>
              ₱ 1, 945, 500
            </p>
            <p className="text-[13px] text-[rgba(0,0,0,0.5)]" style={{ fontFamily: 'Open Sans', fontWeight: 700 }}>
              <span className="text-[10px]">Allocated </span>
              <span className="text-[11px]">₱ 1, 950, 000</span>
            </p>
          </motion.div>
        </div>

        {/* Download PDF Button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleDownloadPDF}
          className="bg-[#1e3c72] text-white px-6 py-3 rounded-lg hover:bg-[#152d5a] transition-colors text-[13px] flex items-center gap-2"
          style={{ fontFamily: 'Open Sans', fontWeight: 700 }}
        >
          <Download className="w-4 h-4" />
          Download Liquidation PDF
        </motion.button>
      </motion.div>

      {/* Information Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl shadow-sm p-6 border border-[#e5e7eb]"
      >
        <h3 className="text-[#1f2937] text-lg mb-4" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          About Audit & Liquidation
        </h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-[#1f2937] mb-2" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
              COA Compliance
            </h4>
            <p className="text-[13px] text-[#6b7280]" style={{ fontFamily: 'Open Sans' }}>
              This module ensures compliance with Commission on Audit (COA) requirements by maintaining detailed records of all disbursements and fund allocations.
            </p>
          </div>
          <div>
            <h4 className="text-[#1f2937] mb-2" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
              Liquidation Summary
            </h4>
            <p className="text-[13px] text-[#6b7280]" style={{ fontFamily: 'Open Sans' }}>
              Generate comprehensive reports showing total disbursements, remaining funds, and detailed breakdowns by program and barangay. All summaries are timestamped and logged for audit purposes.
            </p>
          </div>
          <div>
            <h4 className="text-[#1f2937] mb-2" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
              Audit Trail
            </h4>
            <p className="text-[13px] text-[#6b7280]" style={{ fontFamily: 'Open Sans' }}>
              View a complete history of all actions performed in the system, including who performed each action and when. This ensures transparency and accountability in fund management.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-[#1e3c72] to-[#2952a3] rounded-xl shadow-lg p-6 text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <FileText className="w-8 h-8 text-blue-200" />
            <span className="text-2xl" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>3</span>
          </div>
          <p className="text-[14px]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
            Total Beneficiaries Paid
          </p>
          <p className="text-[12px] text-blue-200 mt-1" style={{ fontFamily: 'Open Sans' }}>
            0.15% of allocated funds
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-[#22c55e] to-[#16a34a] rounded-xl shadow-lg p-6 text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <Download className="w-8 h-8 text-green-200" />
            <span className="text-2xl" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>99.8%</span>
          </div>
          <p className="text-[14px]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
            Funds Available
          </p>
          <p className="text-[12px] text-green-200 mt-1" style={{ fontFamily: 'Open Sans' }}>
            ₱ 1,945,500 remaining
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-gradient-to-r from-[#f59e0b] to-[#d97706] rounded-xl shadow-lg p-6 text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 text-amber-200" />
            <span className="text-2xl" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>100%</span>
          </div>
          <p className="text-[14px]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
            COA Compliant
          </p>
          <p className="text-[12px] text-amber-200 mt-1" style={{ fontFamily: 'Open Sans' }}>
            All records up to date
          </p>
        </motion.div>
      </div>
    </div>
  );
}