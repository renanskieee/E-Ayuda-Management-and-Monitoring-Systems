import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Eye, 
  ChevronDown,
  Users,
  Shield,
  FileCheck,
  ArrowLeft,
  Save,
  Send
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ValidationPageProps {
  onBack: () => void;
}

export function ValidationPage({ onBack }: ValidationPageProps) {
  const [documentStatus, setDocumentStatus] = useState('complete');
  const [validationNotes, setValidationNotes] = useState('');
  const [selectedApplication] = useState({
    id: 'EA-24-00124',
    applicant: 'Maria Santos',
    program: 'Farmer Assistance',
    status: 'Pending Initial Review',
    dateApplied: 'Jan 15, 2024',
    documents: [
      { id: 1, name: "Farmer's ID", verified: true },
      { id: 2, name: 'Proof of Residency', verified: true },
      { id: 3, name: 'Land Ownership Certificate', verified: false },
    ]
  });

  const handleValidateAndForward = () => {
    if (!validationNotes.trim()) {
      toast.error('Validation notes required', {
        description: 'Please add validation notes before proceeding',
      });
      return;
    }
    
    toast.success('Application validated successfully!', {
      description: 'The application has been forwarded to the approval stage.',
    });
    setTimeout(() => onBack(), 1500);
  };

  const handleReturnForCorrection = () => {
    if (!validationNotes.trim()) {
      toast.error('Validation notes required', {
        description: 'Please specify what needs to be corrected',
      });
      return;
    }

    toast.info('Application returned for correction', {
      description: 'The applicant will be notified of required corrections.',
    });
    setTimeout(() => onBack(), 1500);
  };

  const handleReject = () => {
    if (!validationNotes.trim()) {
      toast.error('Validation notes required', {
        description: 'Please provide a reason for rejection',
      });
      return;
    }

    if (confirm('Are you sure you want to reject this application? This action cannot be undone.')) {
      toast.error('Application rejected', {
        description: 'The applicant will be notified of the rejection.',
      });
      setTimeout(() => onBack(), 1500);
    }
  };

  const getStatusColor = (status: string) => {
    if (status.includes('Pending')) return 'bg-orange-100 text-orange-800 border-orange-200';
    if (status.includes('Approved')) return 'bg-green-100 text-green-800 border-green-200';
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 mt-16">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-[#6b7280] hover:text-[#111827] mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Applications
          </button>
          <h1 className="text-[#1f2937] text-2xl">
            Initial Application Validation Center
          </h1>
          <p className="text-[#6b7280] mt-1">Reference: {selectedApplication.id}</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 border border-[#e5e7eb] rounded-lg text-[#374151] hover:bg-[#f9fafb] transition-colors flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Progress
          </button>
        </div>
      </div>

      {/* Applicant Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-100"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-[#6b7280]">Applicant</p>
              <p className="text-xl text-[#111827] mt-1">{selectedApplication.applicant}</p>
              <div className="flex items-center gap-4 mt-3">
                <div>
                  <p className="text-sm text-[#6b7280]">Program</p>
                  <p className="text-[#111827]">{selectedApplication.program}</p>
                </div>
                <div className="h-8 w-px bg-blue-200" />
                <div>
                  <p className="text-sm text-[#6b7280]">Date Applied</p>
                  <p className="text-[#111827]">{selectedApplication.dateApplied}</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border ${getStatusColor(selectedApplication.status)}`}>
              <AlertCircle className="w-4 h-4" />
              {selectedApplication.status}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Document Verification */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl border border-[#e5e7eb] overflow-hidden"
      >
        <div className="p-6 border-b border-[#e5e7eb] bg-gradient-to-r from-purple-50 to-pink-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center">
              <FileCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-[#111827]">Document Verification</h2>
              <p className="text-sm text-[#6b7280]">Review and verify submitted documents</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {/* Document Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {selectedApplication.documents.map((doc) => (
              <button
                key={doc.id}
                className="flex items-center justify-between p-4 border border-[#e5e7eb] rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-[#6b7280] group-hover:text-blue-500" />
                  <span className="text-sm text-[#111827]">{doc.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  {doc.verified && (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  )}
                  <Eye className="w-4 h-4 text-[#6b7280] group-hover:text-blue-500" />
                </div>
              </button>
            ))}
          </div>

          {/* Document Review Status */}
          <div>
            <label className="block text-sm text-[#6b7280] mb-2">
              Document Review Status
            </label>
            <div className="relative">
              <select
                value={documentStatus}
                onChange={(e) => setDocumentStatus(e.target.value)}
                className="w-full px-4 py-3 pr-10 border border-[#e5e7eb] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="complete">Documents are Complete and Clear</option>
                <option value="incomplete">Missing Documents</option>
                <option value="unclear">Documents Need Clarification</option>
                <option value="invalid">Invalid Documents</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280] pointer-events-none" />
            </div>
          </div>

          {/* Status Indicator */}
          <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <div>
              <p className="text-sm text-green-800">All required documents have been submitted</p>
              <p className="text-xs text-green-600 mt-1">Last verified: 2 minutes ago</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* System Duplicate Check */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl border border-[#e5e7eb] overflow-hidden"
      >
        <div className="p-6 border-b border-[#e5e7eb] bg-gradient-to-r from-green-50 to-emerald-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-[#111827]">System Duplicate Check</h2>
              <p className="text-sm text-[#6b7280]">Automated verification against database</p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-4 p-5 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="text-green-800">No Duplicate Applications Found</p>
              <p className="text-sm text-green-600 mt-1">
                No potential duplicates found in the centralized database.
              </p>
              <div className="flex items-center gap-4 mt-3 text-xs text-green-700">
                <span>✓ Name verification passed</span>
                <span>✓ Address verification passed</span>
                <span>✓ ID verification passed</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Validation Notes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl border border-[#e5e7eb] overflow-hidden"
      >
        <div className="p-6 border-b border-[#e5e7eb] bg-gradient-to-r from-amber-50 to-orange-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-[#111827]">Validation Notes</h2>
              <p className="text-sm text-[#6b7280]">Record findings for audit trail</p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <textarea
            value={validationNotes}
            onChange={(e) => setValidationNotes(e.target.value)}
            placeholder="Enter any relevant remarks or findings for audit trail..."
            rows={5}
            className="w-full px-4 py-3 border border-[#e5e7eb] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
          <p className="text-sm text-[#6b7280] mt-2">
            {validationNotes.length} characters
          </p>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl border border-[#e5e7eb] p-6"
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleValidateAndForward}
            className="w-full sm:w-auto px-8 py-4 bg-[#1e3c72] text-white rounded-lg hover:bg-[#152d5a] transition-colors flex items-center justify-center gap-2 shadow-lg"
          >
            <Send className="w-5 h-5" />
            Validate & Forward to Approval
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleReturnForCorrection}
            className="w-full sm:w-auto px-8 py-4 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
          >
            <AlertCircle className="w-5 h-5" />
            Return for Correction
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleReject}
            className="w-full sm:w-auto px-8 py-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
          >
            <XCircle className="w-5 h-5" />
            Reject Application
          </motion.button>
        </div>

        {/* Tips */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">Validation Tips:</p>
              <ul className="space-y-1 text-blue-700">
                <li>• Ensure all required documents are clear and legible</li>
                <li>• Verify applicant information matches submitted documents</li>
                <li>• Add detailed notes for transparency and audit purposes</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}