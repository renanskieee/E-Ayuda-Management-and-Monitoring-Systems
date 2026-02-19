import { useState, useEffect } from 'react';
import { 
  Search, 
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
  Send,
  X,
  Loader2,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner@2.0.3';

interface Application {
  id: string;
  residentName: string;
  assistanceType: string;
  dateApplied: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  documents?: { id: number; name: string; verified: boolean; url?: string }[];
}

interface ApplicationsPageProps {
  applications: Application[];
  onApplicationClick: (application: Application) => void;
}

interface ImageViewerModalProps {
  isOpen: boolean;
  imageUrl: string;
  imageName: string;
  onClose: () => void;
}

interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText: string;
  cancelText: string;
  onConfirm: () => void;
  onCancel: () => void;
  type: 'success' | 'warning' | 'danger';
}

function ConfirmationModal({ isOpen, title, message, confirmText, cancelText, onConfirm, onCancel, type }: ConfirmationModalProps) {
  const getTypeColors = () => {
    switch (type) {
      case 'success':
        return { bg: 'bg-green-500', hover: 'hover:bg-green-600', icon: CheckCircle };
      case 'warning':
        return { bg: 'bg-orange-500', hover: 'hover:bg-orange-600', icon: AlertCircle };
      case 'danger':
        return { bg: 'bg-red-500', hover: 'hover:bg-red-600', icon: XCircle };
    }
  };

  const colors = getTypeColors();
  const Icon = colors.icon;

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
            onClick={onCancel}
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
              <div className={`p-6 ${colors.bg} text-white`}>
                <div className="flex items-center gap-3">
                  <Icon className="w-6 h-6" />
                  <h3 className="text-lg">{title}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-[#6b7280]">{message}</p>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 p-6 border-t border-[#e5e7eb] bg-[#f9fafb]">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onCancel}
                  className="px-4 py-2 text-[#374151] hover:bg-white rounded-lg transition-colors border border-[#e5e7eb]"
                >
                  {cancelText}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onConfirm}
                  className={`px-4 py-2 ${colors.bg} ${colors.hover} text-white rounded-lg transition-colors`}
                >
                  {confirmText}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function ImageViewerModal({ isOpen, imageUrl, imageName, onClose }: ImageViewerModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl z-[101]"
          >
            <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-[#e5e7eb] bg-[#f9fafb]">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-[#3b82f6]" />
                  <h3 className="text-[#111827]">{imageName}</h3>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-[#6b7280]" />
                </button>
              </div>

              {/* Image */}
              <div className="p-6 bg-gray-50 flex items-center justify-center max-h-[70vh]">
                <motion.img
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  src={imageUrl}
                  alt={imageName}
                  className="max-w-full max-h-[60vh] object-contain rounded-lg shadow-lg"
                />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function ApplicationsPage({ applications, onApplicationClick }: ApplicationsPageProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [validatingApplication, setValidatingApplication] = useState<Application | null>(null);
  const [documentStatus, setDocumentStatus] = useState('complete');
  const [validationNotes, setValidationNotes] = useState('');
  const [selectedImage, setSelectedImage] = useState<{ url: string; name: string } | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isCheckingDuplicates, setIsCheckingDuplicates] = useState(true);
  const [documentsState, setDocumentsState] = useState<{ id: number; name: string; verified: boolean; url?: string }[]>([]);
  const [confirmationModal, setConfirmationModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmText: string;
    type: 'success' | 'warning' | 'danger';
    action: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    confirmText: '',
    type: 'success',
    action: () => {},
  });

  // Mock documents for each application
  const getMockDocuments = (appId: string) => [
    { 
      id: 1, 
      name: "Valid ID", 
      verified: true,
      url: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800&q=80"
    },
    { 
      id: 2, 
      name: 'Barangay Certificate', 
      verified: true,
      url: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80"
    },
    { 
      id: 3, 
      name: 'Proof of Residency', 
      verified: false,
      url: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80"
    },
  ];

  // Simulate duplicate check on mount
  useEffect(() => {
    if (validatingApplication) {
      setIsCheckingDuplicates(true);
      const timer = setTimeout(() => {
        setIsCheckingDuplicates(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [validatingApplication]);

  // Auto-save functionality
  useEffect(() => {
    if (validatingApplication && (validationNotes || documentStatus !== 'complete')) {
      const timer = setTimeout(() => {
        handleSaveProgress(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [validationNotes, documentStatus]);

  const filteredApplications = applications.filter(app => {
    const matchesFilter = 
      activeFilter === 'all' || 
      (activeFilter === 'pending' && app.status === 'Pending') ||
      (activeFilter === 'approved' && app.status === 'Approved') ||
      (activeFilter === 'rejected' && app.status === 'Rejected');

    const matchesSearch = 
      searchQuery === '' ||
      app.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.residentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.assistanceType.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-[#ffedd5] text-[#9a3412]';
      case 'Approved':
        return 'bg-[#dcfce7] text-[#166534]';
      case 'Rejected':
        return 'bg-[#fee2e2] text-[#991b1b]';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getDocumentStatusInfo = () => {
    switch (documentStatus) {
      case 'complete':
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          text: 'text-green-800',
          subtext: 'text-green-600',
          icon: CheckCircle,
          message: 'All required documents have been submitted',
          submessage: 'Documents are complete and ready for validation'
        };
      case 'incomplete':
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          text: 'text-red-800',
          subtext: 'text-red-600',
          icon: XCircle,
          message: 'Missing required documents',
          submessage: 'Applicant needs to submit additional documents'
        };
      case 'unclear':
        return {
          bg: 'bg-orange-50',
          border: 'border-orange-200',
          text: 'text-orange-800',
          subtext: 'text-orange-600',
          icon: AlertCircle,
          message: 'Documents need clarification',
          submessage: 'Some documents are unclear or unreadable'
        };
      case 'invalid':
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          text: 'text-red-800',
          subtext: 'text-red-600',
          icon: XCircle,
          message: 'Invalid documents detected',
          submessage: 'Some documents do not meet requirements'
        };
      default:
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          text: 'text-green-800',
          subtext: 'text-green-600',
          icon: CheckCircle,
          message: 'All required documents have been submitted',
          submessage: 'Documents are complete and ready for validation'
        };
    }
  };

  const calculateProgress = () => {
    let progress = 0;
    const verifiedDocs = documentsState.filter(d => d.verified).length;
    const totalDocs = documentsState.length;
    
    // Documents verified (40%)
    progress += (verifiedDocs / totalDocs) * 40;
    
    // Document status selected (20%)
    if (documentStatus) progress += 20;
    
    // Validation notes added (40%)
    if (validationNotes.trim().length > 20) progress += 40;
    else if (validationNotes.trim().length > 0) progress += 20;
    
    return Math.round(progress);
  };

  const filters = [
    { id: 'all', label: 'All Applications' },
    { id: 'pending', label: 'Pending Review' },
    { id: 'approved', label: 'Approved' },
    { id: 'rejected', label: 'Rejected' },
  ] as const;

  const handleValidateClick = (e: React.MouseEvent, app: Application) => {
    e.stopPropagation();
    setValidatingApplication(app);
    setDocumentStatus('complete');
    setValidationNotes('');
    setDocumentsState(getMockDocuments(app.id));
    setLastSaved(null);
  };

  const handleBackToList = () => {
    setValidatingApplication(null);
    setDocumentStatus('complete');
    setValidationNotes('');
    setDocumentsState([]);
    setLastSaved(null);
  };

  const handleSaveProgress = async (isAutoSave = false) => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    setLastSaved(new Date());
    
    if (!isAutoSave) {
      toast.success('Progress saved successfully!', {
        description: 'Your validation progress has been saved.',
      });
    }
  };

  const handleValidateAndForward = () => {
    if (!validationNotes.trim()) {
      toast.error('Validation notes required', {
        description: 'Please add validation notes before proceeding',
      });
      return;
    }
    
    setConfirmationModal({
      isOpen: true,
      title: 'Validate Application',
      message: 'Are you sure you want to validate and forward this application to the approval stage?',
      confirmText: 'Yes, Validate',
      type: 'success',
      action: () => {
        toast.success('Application validated successfully!', {
          description: 'The application has been forwarded to the approval stage.',
        });
        setTimeout(() => handleBackToList(), 1500);
      }
    });
  };

  const handleReturnForCorrection = () => {
    if (!validationNotes.trim()) {
      toast.error('Validation notes required', {
        description: 'Please specify what needs to be corrected',
      });
      return;
    }

    setConfirmationModal({
      isOpen: true,
      title: 'Return for Correction',
      message: 'Are you sure you want to return this application to the applicant for corrections?',
      confirmText: 'Yes, Return',
      type: 'warning',
      action: () => {
        toast.info('Application returned for correction', {
          description: 'The applicant will be notified of required corrections.',
        });
        setTimeout(() => handleBackToList(), 1500);
      }
    });
  };

  const handleReject = () => {
    if (!validationNotes.trim()) {
      toast.error('Validation notes required', {
        description: 'Please provide a reason for rejection',
      });
      return;
    }

    setConfirmationModal({
      isOpen: true,
      title: 'Reject Application',
      message: 'Are you sure you want to reject this application? This action cannot be undone.',
      confirmText: 'Yes, Reject',
      type: 'danger',
      action: () => {
        toast.error('Application rejected', {
          description: 'The applicant will be notified of the rejection.',
        });
        setTimeout(() => handleBackToList(), 1500);
      }
    });
  };

  const runDuplicateCheck = () => {
    setIsCheckingDuplicates(true);
    const timer = setTimeout(() => {
      setIsCheckingDuplicates(false);
      toast.success('Duplicate check completed', {
        description: 'No duplicates found in the system.',
      });
    }, 2000);
    return () => clearTimeout(timer);
  };

  const toggleDocumentVerification = (docId: number) => {
    setDocumentsState(prev => 
      prev.map(doc => 
        doc.id === docId ? { ...doc, verified: !doc.verified } : doc
      )
    );
  };

  const handleImageClick = (doc: { name: string; url?: string }) => {
    if (doc.url) {
      setSelectedImage({ url: doc.url, name: doc.name });
    }
  };

  const closeConfirmationModal = () => {
    setConfirmationModal(prev => ({ ...prev, isOpen: false }));
  };

  const confirmAction = () => {
    confirmationModal.action();
    closeConfirmationModal();
  };

  // If validating an application, show validation view
  if (validatingApplication) {
    const statusInfo = getDocumentStatusInfo();
    const StatusIcon = statusInfo.icon;
    const progress = calculateProgress();

    return (
      <div className="max-w-7xl mx-auto space-y-6 mt-16">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <motion.button
              whileHover={{ x: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBackToList}
              className="flex items-center gap-2 text-[#6b7280] hover:text-[#111827] mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Applications
            </motion.button>
            <h1 className="text-[#1f2937] text-2xl">
              Initial Application Validation Center
            </h1>
            <p className="text-[#6b7280] mt-1">Reference: {validatingApplication.id}</p>
          </div>
          <div className="flex items-center gap-3">
            <AnimatePresence mode="wait">
              {lastSaved && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center gap-2 text-sm text-green-600"
                >
                  <Check className="w-4 h-4" />
                  <span>Saved {lastSaved.toLocaleTimeString()}</span>
                </motion.div>
              )}
            </AnimatePresence>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSaveProgress(false)}
              disabled={isSaving}
              className="px-4 py-2 border border-[#e5e7eb] rounded-lg text-[#374151] hover:bg-[#f9fafb] transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Progress
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Progress Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-[#e5e7eb] p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-[#6b7280]">Validation Progress</span>
            <span className="text-sm font-medium text-[#111827]">{progress}%</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
            />
          </div>
        </motion.div>

        {/* Applicant Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-100"
        >
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-start gap-4">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white"
              >
                <Users className="w-6 h-6" />
              </motion.div>
              <div>
                <p className="text-sm text-[#6b7280]">Applicant</p>
                <p className="text-xl text-[#111827] mt-1">{validatingApplication.residentName}</p>
                <div className="flex items-center gap-4 mt-3 flex-wrap">
                  <div>
                    <p className="text-sm text-[#6b7280]">Program</p>
                    <p className="text-[#111827]">{validatingApplication.assistanceType}</p>
                  </div>
                  <div className="h-8 w-px bg-blue-200" />
                  <div>
                    <p className="text-sm text-[#6b7280]">Date Applied</p>
                    <p className="text-[#111827]">{validatingApplication.dateApplied}</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <motion.span
                whileHover={{ scale: 1.05 }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border ${getStatusColor(validatingApplication.status)}`}
              >
                <AlertCircle className="w-4 h-4" />
                {validatingApplication.status}
              </motion.span>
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
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center"
              >
                <FileCheck className="w-5 h-5 text-white" />
              </motion.div>
              <div>
                <h2 className="text-[#111827]">Document Verification</h2>
                <p className="text-sm text-[#6b7280]">Review and verify submitted documents (click to view)</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {/* Document Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {documentsState.map((doc) => (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: doc.id * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => toggleDocumentVerification(doc.id)}
                    className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                      doc.verified 
                        ? 'bg-green-500 border-green-500' 
                        : 'border-gray-300 hover:border-green-400'
                    }`}
                  >
                    <AnimatePresence>
                      {doc.verified && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                        >
                          <Check className="w-3 h-3 text-white" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleImageClick(doc)}
                    className="flex-1 flex items-center justify-between p-4 border border-[#e5e7eb] rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-[#6b7280] group-hover:text-blue-500 transition-colors" />
                      <span className="text-sm text-[#111827]">{doc.name}</span>
                    </div>
                    <Eye className="w-4 h-4 text-[#6b7280] group-hover:text-blue-500 transition-colors" />
                  </motion.button>
                </motion.div>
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
                  className="w-full px-4 py-3 pr-10 border border-[#e5e7eb] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white transition-all"
                >
                  <option value="complete">Documents are Complete and Clear</option>
                  <option value="incomplete">Missing Documents</option>
                  <option value="unclear">Documents Need Clarification</option>
                  <option value="invalid">Invalid Documents</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280] pointer-events-none" />
              </div>
            </div>

            {/* Status Indicator - Dynamic */}
            <AnimatePresence mode="wait">
              <motion.div
                key={documentStatus}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
                className={`flex items-center gap-3 p-4 ${statusInfo.bg} border ${statusInfo.border} rounded-lg`}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: "spring" }}
                >
                  <StatusIcon className={`w-5 h-5 ${statusInfo.text}`} />
                </motion.div>
                <div>
                  <p className={`text-sm ${statusInfo.text}`}>{statusInfo.message}</p>
                  <p className={`text-xs ${statusInfo.subtext} mt-1`}>{statusInfo.submessage}</p>
                </div>
              </motion.div>
            </AnimatePresence>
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
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ rotate: isCheckingDuplicates ? 360 : 0 }}
                  transition={{ duration: 2, repeat: isCheckingDuplicates ? Infinity : 0, ease: "linear" }}
                  className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center"
                >
                  <Shield className="w-5 h-5 text-white" />
                </motion.div>
                <div>
                  <h2 className="text-[#111827]">System Duplicate Check</h2>
                  <p className="text-sm text-[#6b7280]">Automated verification against database</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={runDuplicateCheck}
                disabled={isCheckingDuplicates}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isCheckingDuplicates ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Checking...
                  </>
                ) : (
                  <>
                    <Shield className="w-4 h-4" />
                    Run Check
                  </>
                )}
              </motion.button>
            </div>
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              {isCheckingDuplicates ? (
                <motion.div
                  key="checking"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-4 p-5 bg-blue-50 border border-blue-200 rounded-lg"
                >
                  <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                  <div className="flex-1">
                    <p className="text-blue-800">Checking for duplicates...</p>
                    <p className="text-sm text-blue-600 mt-1">
                      Scanning centralized database for potential matches
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="complete"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="flex items-center gap-4 p-5 bg-green-50 border border-green-200 rounded-lg"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="flex-shrink-0 w-12 h-12 rounded-full bg-green-100 flex items-center justify-center"
                  >
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </motion.div>
                  <div className="flex-1">
                    <p className="text-green-800">No Duplicate Applications Found</p>
                    <p className="text-sm text-green-600 mt-1">
                      No potential duplicates found in the centralized database.
                    </p>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="flex items-center gap-4 mt-3 text-xs text-green-700 flex-wrap"
                    >
                      <span>✓ Name verification passed</span>
                      <span>✓ Address verification passed</span>
                      <span>✓ ID verification passed</span>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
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
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center"
              >
                <FileText className="w-5 h-5 text-white" />
              </motion.div>
              <div>
                <h2 className="text-[#111827]">Validation Notes</h2>
                <p className="text-sm text-[#6b7280]">Record findings for audit trail</p>
              </div>
            </div>
          </div>

          <div className="p-6">
            <motion.textarea
              whileFocus={{ scale: 1.01 }}
              value={validationNotes}
              onChange={(e) => setValidationNotes(e.target.value)}
              placeholder="Enter any relevant remarks or findings for audit trail..."
              rows={5}
              className="w-full px-4 py-3 border border-[#e5e7eb] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all"
            />
            <div className="flex items-center justify-between mt-2">
              <p className="text-sm text-[#6b7280]">
                {validationNotes.length} characters
              </p>
              {validationNotes.length > 20 && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-xs text-green-600 flex items-center gap-1"
                >
                  <Check className="w-3 h-3" />
                  Sufficient detail
                </motion.span>
              )}
            </div>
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
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleValidateAndForward}
              className="w-full sm:w-auto px-8 py-4 bg-[#1e3c72] text-white rounded-lg hover:bg-[#152d5a] transition-colors flex items-center justify-center gap-2 shadow-lg"
            >
              <CheckCircle className="w-5 h-5" />
              Validate
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleReturnForCorrection}
              className="w-full sm:w-auto px-8 py-4 bg-[#f59e0b] text-white rounded-lg hover:bg-[#d97706] transition-colors flex items-center justify-center gap-2 shadow-lg"
            >
              <AlertCircle className="w-5 h-5" />
              Return for Correction
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleReject}
              className="w-full sm:w-auto px-8 py-4 bg-[#ef4444] text-white rounded-lg hover:bg-[#dc2626] transition-colors flex items-center justify-center gap-2 shadow-lg"
            >
              <XCircle className="w-5 h-5" />
              Reject
            </motion.button>
          </div>

          {/* Tips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg"
          >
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
          </motion.div>
        </motion.div>

        {/* Image Viewer Modal */}
        <ImageViewerModal
          isOpen={!!selectedImage}
          imageUrl={selectedImage?.url || ''}
          imageName={selectedImage?.name || ''}
          onClose={() => setSelectedImage(null)}
        />

        {/* Confirmation Modal */}
        <ConfirmationModal
          isOpen={confirmationModal.isOpen}
          title={confirmationModal.title}
          message={confirmationModal.message}
          confirmText={confirmationModal.confirmText}
          cancelText="Cancel"
          onConfirm={confirmAction}
          onCancel={closeConfirmationModal}
          type={confirmationModal.type}
        />
      </div>
    );
  }

  // Normal applications list view
  return (
    <div className="max-w-7xl mx-auto space-y-6 mt-16">
      {/* Page Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-[#1f2937] text-2xl mb-2">Application Management & Validation</h1>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-4">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search for name, reference number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 pl-4 pr-12 border border-[#e5e7eb] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent"
          />
        </div>
        <button className="px-6 py-3 bg-[#1e3c72] text-white rounded-lg hover:bg-[#152d5a] transition-colors flex items-center gap-2">
          <Search className="w-4 h-4" />
          Search
        </button>
      </div>

      {/* Main Content Card */}
      <div className="bg-white rounded-xl border border-[#e5e7eb] shadow-sm overflow-hidden">
        {/* Filter Tabs */}
        <div className="p-6 border-b border-[#e5e7eb]">
          <div className="flex items-center gap-6 overflow-x-auto">
            {filters.map((filter) => (
              <motion.button
                key={filter.id}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter(filter.id)}
                className={`pb-2 px-1 whitespace-nowrap transition-all ${
                  activeFilter === filter.id
                    ? 'border-b-2 border-[#1e3c72] text-[#111827]'
                    : 'text-[#6b7280] hover:text-[#111827]'
                }`}
              >
                {filter.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f9fafb]">
              <tr>
                <th className="text-left px-6 py-3 text-xs text-[#6b7280]">Reference Number</th>
                <th className="text-left px-6 py-3 text-xs text-[#6b7280]">Applicant Name</th>
                <th className="text-left px-6 py-3 text-xs text-[#6b7280]">Program</th>
                <th className="text-left px-6 py-3 text-xs text-[#6b7280]">Date Applied</th>
                <th className="text-left px-6 py-3 text-xs text-[#6b7280]">Status</th>
                <th className="text-left px-6 py-3 text-xs text-[#6b7280]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredApplications.length > 0 ? (
                filteredApplications.map((app, index) => (
                  <motion.tr
                    key={app.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                    onClick={() => onApplicationClick(app)}
                    whileHover={{ backgroundColor: '#f9fafb' }}
                    className="border-t border-[#e5e7eb] cursor-pointer transition-colors"
                  >
                    <td className="px-6 py-4 text-sm text-[#111827]">{app.id}</td>
                    <td className="px-6 py-4 text-sm text-[#111827]">{app.residentName}</td>
                    <td className="px-6 py-4 text-sm text-[#111827]">{app.assistanceType}</td>
                    <td className="px-6 py-4 text-sm text-[#6b7280]">{app.dateApplied}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => handleValidateClick(e, app)}
                        className="px-3 py-1 bg-[#1e3c72] text-white rounded-full text-xs hover:bg-[#152d5a] transition-colors"
                      >
                        Validate
                      </motion.button>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <Search className="w-12 h-12 text-[#9ca3af]" />
                      <p className="text-[#6b7280]">No applications found</p>
                      <p className="text-sm text-[#9ca3af]">Try adjusting your search or filter criteria</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination (placeholder) */}
        {filteredApplications.length > 0 && (
          <div className="p-4 border-t border-[#e5e7eb] flex items-center justify-between">
            <p className="text-sm text-[#6b7280]">
              Showing {filteredApplications.length} of {applications.length} applications
            </p>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 border border-[#e5e7eb] rounded-lg text-sm text-[#6b7280] hover:bg-[#f9fafb] transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                Previous
              </button>
              <button className="px-3 py-1 bg-[#1e3c72] text-white rounded-lg text-sm hover:bg-[#152d5a] transition-colors">
                1
              </button>
              <button className="px-3 py-1 border border-[#e5e7eb] rounded-lg text-sm text-[#6b7280] hover:bg-[#f9fafb] transition-colors">
                2
              </button>
              <button className="px-3 py-1 border border-[#e5e7eb] rounded-lg text-sm text-[#6b7280] hover:bg-[#f9fafb] transition-colors">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}