import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Eye, 
  FileText, 
  CheckCircle, 
  Clock,
  AlertCircle,
  Send,
  Download,
  Search,
  X,
  Loader2,
  Image as ImageIcon
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface BeneficiaryList {
  id: string;
  listName: string;
  program: string;
  count: number;
  certificationStatus: 'Approved' | 'Pending' | 'Rejected';
  mswdoStatus: string;
  mswdoDate: string;
  actionStatus: 'Submitted' | 'View Details' | 'Pending Submission';
  beneficiaries?: Beneficiary[];
}

interface Beneficiary {
  id: string;
  name: string;
  address: string;
  contactNumber: string;
  assistanceType: string;
  dateValidated: string;
  validatedBy: string;
}

interface DownloadModalProps {
  isOpen: boolean;
  list: BeneficiaryList | null;
  onClose: () => void;
  onDownload: (format: 'png' | 'jpg' | 'pdf') => void;
}

interface ForwardModalProps {
  isOpen: boolean;
  list: BeneficiaryList | null;
  onClose: () => void;
  onConfirm: () => void;
}

interface BeneficiaryDetailsModalProps {
  isOpen: boolean;
  list: BeneficiaryList | null;
  onClose: () => void;
}

function DownloadModal({ isOpen, list, onClose, onDownload }: DownloadModalProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async (format: 'png' | 'jpg' | 'pdf') => {
    setIsDownloading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsDownloading(false);
    onDownload(format);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && list && (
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
                    <h3 className="text-lg">Download List</h3>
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
                  Download <span className="font-medium text-[#111827]">{list.listName}</span> in your preferred format:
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
                        <p className="text-sm text-[#6b7280]">Best for printing and sharing</p>
                      </div>
                    </div>
                    <Download className="w-5 h-5 text-[#6b7280] group-hover:text-blue-500 transition-colors" />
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
                    <Download className="w-5 h-5 text-[#6b7280] group-hover:text-blue-500 transition-colors" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleDownload('jpg')}
                    disabled={isDownloading}
                    className="w-full p-4 border-2 border-[#e5e7eb] rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all flex items-center justify-between group disabled:opacity-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                        <ImageIcon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-[#111827]">JPG Image</p>
                        <p className="text-sm text-[#6b7280]">Compressed image format</p>
                      </div>
                    </div>
                    <Download className="w-5 h-5 text-[#6b7280] group-hover:text-blue-500 transition-colors" />
                  </motion.button>
                </div>

                {isDownloading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-3"
                  >
                    <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                    <p className="text-sm text-blue-800">Preparing download...</p>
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

function ForwardModal({ isOpen, list, onClose, onConfirm }: ForwardModalProps) {
  const [isForwarding, setIsForwarding] = useState(false);

  const handleConfirm = async () => {
    setIsForwarding(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsForwarding(false);
    onConfirm();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && list && (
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
              <div className="p-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                <div className="flex items-center gap-3">
                  <Send className="w-6 h-6" />
                  <h3 className="text-lg">Forward to MSWDO</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-[#6b7280] mb-4">
                  Are you sure you want to forward <span className="font-medium text-[#111827]">{list.listName}</span> to MSWDO?
                </p>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-800">
                      <p className="font-medium mb-1">Important Information:</p>
                      <ul className="space-y-1 text-blue-700">
                        <li>• This list contains {list.count} validated beneficiaries</li>
                        <li>• MSWDO will be notified immediately</li>
                        <li>• You can track acknowledgement status after submission</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {isForwarding && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3"
                  >
                    <Loader2 className="w-5 h-5 text-green-600 animate-spin" />
                    <p className="text-sm text-green-800">Forwarding to MSWDO...</p>
                  </motion.div>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 p-6 border-t border-[#e5e7eb] bg-[#f9fafb]">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  disabled={isForwarding}
                  className="px-4 py-2 text-[#374151] hover:bg-white rounded-lg transition-colors border border-[#e5e7eb] disabled:opacity-50"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleConfirm}
                  disabled={isForwarding}
                  className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors disabled:opacity-50"
                >
                  {isForwarding ? 'Forwarding...' : 'Confirm Forward'}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function BeneficiaryDetailsModal({ isOpen, list, onClose }: BeneficiaryDetailsModalProps) {
  return (
    <AnimatePresence>
      {isOpen && list && (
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
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl max-h-[90vh] z-[101] overflow-hidden"
          >
            <div className="bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
              {/* Header */}
              <div className="p-6 bg-gradient-to-r from-indigo-500 to-purple-500 text-white flex-shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Users className="w-6 h-6" />
                    <div>
                      <h3 className="text-lg">{list.listName}</h3>
                      <p className="text-sm text-indigo-100 mt-1">
                        {list.count} Validated Beneficiaries
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Program Info */}
              <div className="p-4 bg-indigo-50 border-b border-indigo-100 flex-shrink-0">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-6">
                    <div>
                      <p className="text-xs text-[#6b7280]">Program Category</p>
                      <p className="text-sm text-[#111827] mt-1">{list.program}</p>
                    </div>
                    <div className="h-8 w-px bg-indigo-200" />
                    <div>
                      <p className="text-xs text-[#6b7280]">MSWDO Status</p>
                      <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs border mt-1 ${
                        list.mswdoStatus === 'Acknowledged' ? 'bg-[#d1fae5] text-[#065f46] border-[#a7f3d0]' :
                        list.mswdoStatus === 'Submitted' ? 'bg-[#fef3c7] text-[#92400e] border-[#fde68a]' :
                        'bg-[#e0e7ff] text-[#3730a3] border-[#c7d2fe]'
                      }`}>
                        {list.mswdoStatus === 'Acknowledged' && <CheckCircle className="w-3 h-3" />}
                        {list.mswdoStatus === 'Submitted' && <Clock className="w-3 h-3" />}
                        {list.mswdoStatus === 'Not Forwarded' && <Send className="w-3 h-3" />}
                        {list.mswdoStatus}
                      </span>
                    </div>
                    <div className="h-8 w-px bg-indigo-200" />
                    <div>
                      <p className="text-xs text-[#6b7280]">Last Updated</p>
                      <p className="text-sm text-[#111827] mt-1">{list.mswdoDate}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Beneficiaries List */}
              <div className="flex-1 overflow-y-auto">
                {list.beneficiaries && list.beneficiaries.length > 0 ? (
                  <table className="w-full">
                    <thead className="bg-[#f9fafb] sticky top-0 z-10">
                      <tr>
                        <th className="text-left px-6 py-3 text-xs text-[#6b7280]">#</th>
                        <th className="text-left px-6 py-3 text-xs text-[#6b7280]">BENEFICIARY NAME</th>
                        <th className="text-left px-6 py-3 text-xs text-[#6b7280]">ADDRESS</th>
                        <th className="text-left px-6 py-3 text-xs text-[#6b7280]">CONTACT NUMBER</th>
                        <th className="text-left px-6 py-3 text-xs text-[#6b7280]">DATE VALIDATED</th>
                        <th className="text-left px-6 py-3 text-xs text-[#6b7280]">VALIDATED BY</th>
                      </tr>
                    </thead>
                    <tbody>
                      {list.beneficiaries.map((beneficiary, index) => (
                        <motion.tr
                          key={beneficiary.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="border-t border-[#e5e7eb] hover:bg-indigo-50 transition-colors"
                        >
                          <td className="px-6 py-4 text-sm text-[#6b7280]">{index + 1}</td>
                          <td className="px-6 py-4 text-sm text-[#111827] font-medium">{beneficiary.name}</td>
                          <td className="px-6 py-4 text-sm text-[#6b7280]">{beneficiary.address}</td>
                          <td className="px-6 py-4 text-sm text-[#6b7280]">{beneficiary.contactNumber}</td>
                          <td className="px-6 py-4 text-sm text-[#6b7280]">{beneficiary.dateValidated}</td>
                          <td className="px-6 py-4 text-sm text-[#6b7280]">{beneficiary.validatedBy}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="flex flex-col items-center justify-center py-16 px-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                      <Users className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-[#6b7280] text-center">No beneficiary details available yet</p>
                    <p className="text-sm text-[#9ca3af] text-center mt-1">
                      Beneficiary information will be displayed here once available
                    </p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-[#e5e7eb] bg-[#f9fafb] flex items-center justify-between flex-shrink-0">
                <p className="text-sm text-[#6b7280]">
                  Total: <span className="font-medium text-[#111827]">{list.beneficiaries?.length || 0}</span> beneficiaries displayed
                </p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="px-4 py-2 bg-[#1e3c72] text-white rounded-lg hover:bg-[#152d5a] transition-colors"
                >
                  Close
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function BeneficiariesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'approved' | 'pending'>('all');
  const [selectedList, setSelectedList] = useState<BeneficiaryList | null>(null);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [forwardModalOpen, setForwardModalOpen] = useState(false);
  const [listToDownload, setListToDownload] = useState<BeneficiaryList | null>(null);
  const [listToForward, setListToForward] = useState<BeneficiaryList | null>(null);
  const [beneficiaryDetailsModalOpen, setBeneficiaryDetailsModalOpen] = useState(false);
  const [listToViewDetails, setListToViewDetails] = useState<BeneficiaryList | null>(null);

  // Mock validated applicants categorized by assistance type
  const [beneficiaryLists] = useState<BeneficiaryList[]>([
    {
      id: '1',
      listName: 'Disaster Victim Assistance Program',
      program: 'Disaster Victim Assistance',
      count: 145,
      certificationStatus: 'Approved',
      mswdoStatus: 'Not Forwarded',
      mswdoDate: '-',
      actionStatus: 'View Details',
      beneficiaries: [
        { id: '1', name: 'Juan Dela Cruz', address: 'Zone 1, Purok 2, Barangay San Roque', contactNumber: '09171234567', assistanceType: 'Disaster Victim Assistance', dateValidated: '01/01/2025', validatedBy: 'Maria Garcia' },
        { id: '2', name: 'Maria Santos', address: 'Zone 2, Purok 3, Barangay Poblacion', contactNumber: '09181234567', assistanceType: 'Disaster Victim Assistance', dateValidated: '01/02/2025', validatedBy: 'Juan Rodriguez' },
        { id: '3', name: 'Pedro Reyes', address: 'Zone 3, Purok 1, Barangay Talipapa', contactNumber: '09191234567', assistanceType: 'Disaster Victim Assistance', dateValidated: '01/02/2025', validatedBy: 'Maria Garcia' },
        { id: '4', name: 'Ana Lopez', address: 'Zone 1, Purok 4, Barangay San Roque', contactNumber: '09201234567', assistanceType: 'Disaster Victim Assistance', dateValidated: '01/03/2025', validatedBy: 'Carlos Mendoza' },
        { id: '5', name: 'Roberto Cruz', address: 'Zone 2, Purok 2, Barangay Poblacion', contactNumber: '09211234567', assistanceType: 'Disaster Victim Assistance', dateValidated: '01/03/2025', validatedBy: 'Juan Rodriguez' },
      ]
    },
    {
      id: '2',
      listName: 'Farmer Aid Program',
      program: 'Farmer Aid',
      count: 200,
      certificationStatus: 'Approved',
      mswdoStatus: 'Acknowledged',
      mswdoDate: '01/02/2025',
      actionStatus: 'Submitted',
      beneficiaries: [
        { id: '1', name: 'Ramon Flores', address: 'Sitio Maligaya, Barangay Masaya', contactNumber: '09221234567', assistanceType: 'Farmer Aid', dateValidated: '12/28/2024', validatedBy: 'Maria Garcia' },
        { id: '2', name: 'Gloria Mendez', address: 'Sitio Bukid, Barangay Talipapa', contactNumber: '09231234567', assistanceType: 'Farmer Aid', dateValidated: '12/28/2024', validatedBy: 'Juan Rodriguez' },
        { id: '3', name: 'Eduardo Santos', address: 'Sitio Tahanan, Barangay San Roque', contactNumber: '09241234567', assistanceType: 'Farmer Aid', dateValidated: '12/29/2024', validatedBy: 'Carlos Mendoza' },
        { id: '4', name: 'Luz Ramos', address: 'Sitio Pag-asa, Barangay Poblacion', contactNumber: '09251234567', assistanceType: 'Farmer Aid', dateValidated: '12/29/2024', validatedBy: 'Maria Garcia' },
      ]
    },
    {
      id: '3',
      listName: 'Student Assistance Program',
      program: 'Student Assistance',
      count: 254,
      certificationStatus: 'Approved',
      mswdoStatus: 'Submitted',
      mswdoDate: '01/03/2025',
      actionStatus: 'View Details',
      beneficiaries: [
        { id: '1', name: 'Sofia Reyes', address: 'Zone 1, Purok 1, Barangay San Roque', contactNumber: '09261234567', assistanceType: 'Student Assistance', dateValidated: '12/30/2024', validatedBy: 'Juan Rodriguez' },
        { id: '2', name: 'Miguel Torres', address: 'Zone 2, Purok 2, Barangay Poblacion', contactNumber: '09271234567', assistanceType: 'Student Assistance', dateValidated: '12/30/2024', validatedBy: 'Maria Garcia' },
        { id: '3', name: 'Isabella Cruz', address: 'Zone 3, Purok 3, Barangay Talipapa', contactNumber: '09281234567', assistanceType: 'Student Assistance', dateValidated: '12/31/2024', validatedBy: 'Carlos Mendoza' },
      ]
    },
    {
      id: '4',
      listName: 'Senior Citizen Assistance',
      program: 'Senior Citizen Aid',
      count: 102,
      certificationStatus: 'Approved',
      mswdoStatus: 'Acknowledged',
      mswdoDate: '01/01/2025',
      actionStatus: 'Submitted',
      beneficiaries: [
        { id: '1', name: 'Ernesto Villanueva', address: 'Zone 1, Purok 2, Barangay San Roque', contactNumber: '09291234567', assistanceType: 'Senior Citizen Aid', dateValidated: '12/27/2024', validatedBy: 'Maria Garcia' },
        { id: '2', name: 'Rosario Gonzales', address: 'Zone 2, Purok 1, Barangay Poblacion', contactNumber: '09301234567', assistanceType: 'Senior Citizen Aid', dateValidated: '12/27/2024', validatedBy: 'Juan Rodriguez' },
        { id: '3', name: 'Vicente Santiago', address: 'Zone 3, Purok 4, Barangay Talipapa', contactNumber: '09311234567', assistanceType: 'Senior Citizen Aid', dateValidated: '12/28/2024', validatedBy: 'Carlos Mendoza' },
      ]
    },
    {
      id: '5',
      listName: 'Medical Assistance Program',
      program: 'Medical Assistance',
      count: 89,
      certificationStatus: 'Approved',
      mswdoStatus: 'Not Forwarded',
      mswdoDate: '-',
      actionStatus: 'View Details',
      beneficiaries: [
        { id: '1', name: 'Carmen Bautista', address: 'Zone 1, Purok 3, Barangay San Roque', contactNumber: '09321234567', assistanceType: 'Medical Assistance', dateValidated: '01/04/2025', validatedBy: 'Maria Garcia' },
        { id: '2', name: 'Francisco Alvarez', address: 'Zone 2, Purok 4, Barangay Poblacion', contactNumber: '09331234567', assistanceType: 'Medical Assistance', dateValidated: '01/04/2025', validatedBy: 'Juan Rodriguez' },
      ]
    }
  ]);

  const getCertificationStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'bg-[#dcfce7] text-[#166534] border-[#bbf7d0]';
      case 'Pending':
        return 'bg-[#ffedd5] text-[#9a3412] border-[#fed7aa]';
      case 'Rejected':
        return 'bg-[#fee2e2] text-[#991b1b] border-[#fecaca]';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getMswdoStatusColor = (status: string) => {
    switch (status) {
      case 'Acknowledged':
        return 'bg-[#d1fae5] text-[#065f46] border-[#a7f3d0]';
      case 'Submitted':
        return 'bg-[#fef3c7] text-[#92400e] border-[#fde68a]';
      case 'Not Forwarded':
        return 'bg-[#e0e7ff] text-[#3730a3] border-[#c7d2fe]';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleViewDetails = (list: BeneficiaryList) => {
    setListToViewDetails(list);
    setBeneficiaryDetailsModalOpen(true);
    toast.success('List Details', {
      description: `Viewing details for ${list.listName}`,
    });
  };

  const handleOpenDownloadModal = (list: BeneficiaryList) => {
    setListToDownload(list);
    setDownloadModalOpen(true);
  };

  const handleDownload = (format: 'png' | 'jpg' | 'pdf') => {
    toast.success('Download Complete', {
      description: `${listToDownload?.listName} downloaded as ${format.toUpperCase()}`,
    });
  };

  const handleOpenForwardModal = (list: BeneficiaryList) => {
    setListToForward(list);
    setForwardModalOpen(true);
  };

  const handleForwardToMSWDO = () => {
    toast.success('Forwarded to MSWDO', {
      description: `${listToForward?.listName} has been successfully forwarded to MSWDO`,
    });
    // Update list status
    if (listToForward) {
      // In a real app, this would update the backend
    }
  };

  const filteredLists = beneficiaryLists.filter(list => {
    const matchesSearch = 
      searchQuery === '' ||
      list.listName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      list.program.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = 
      filterStatus === 'all' ||
      (filterStatus === 'approved' && list.certificationStatus === 'Approved') ||
      (filterStatus === 'pending' && list.certificationStatus === 'Pending');

    return matchesSearch && matchesFilter;
  });

  const stats = {
    totalBeneficiaries: beneficiaryLists.reduce((sum, list) => sum + list.count, 0),
    approvedLists: beneficiaryLists.filter(l => l.mswdoStatus === 'Acknowledged').length,
    pendingLists: beneficiaryLists.filter(l => l.certificationStatus === 'Pending').length,
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 mt-16">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-[#1f2937] text-2xl mb-2">Certified Beneficiary Lists</h1>
          <p className="text-[#6b7280] text-sm">
            Validated applicants categorized by assistance type - Ready for MSWDO submission
          </p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0 }}
          className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-blue-100 text-sm mb-1">Total Beneficiaries</p>
              <p className="text-3xl">{stats.totalBeneficiaries.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-green-100 text-sm mb-1">Acknowledged by MSWDO</p>
              <p className="text-3xl">{stats.approvedLists}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-purple-100 text-sm mb-1">Awaiting Submission</p>
              <p className="text-3xl">{filteredLists.filter(l => l.mswdoStatus === 'Not Forwarded').length}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Send className="w-6 h-6" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Search and Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl border border-[#e5e7eb] p-4 shadow-sm"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280]" />
            <input
              type="text"
              placeholder="Search by assistance program name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-[#e5e7eb] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterStatus === 'all'
                  ? 'bg-[#1e3c72] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Programs
            </button>
            <button
              onClick={() => setFilterStatus('approved')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterStatus === 'approved'
                  ? 'bg-[#1e3c72] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Acknowledged
            </button>
            <button
              onClick={() => setFilterStatus('pending')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterStatus === 'pending'
                  ? 'bg-[#1e3c72] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Not Forwarded
            </button>
          </div>
        </div>
      </motion.div>

      {/* Beneficiary Lists Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl border border-[#e5e7eb] shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-[#e5e7eb] bg-gradient-to-r from-indigo-50 to-blue-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-500 flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-[#111827]">Validated Beneficiary Lists by Assistance Type</h2>
                <p className="text-sm text-[#6b7280]">Automatically generated from validated applications</p>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f9fafb]">
              <tr>
                <th className="text-left px-6 py-4 text-xs text-[#6b7280]">ASSISTANCE PROGRAM</th>
                <th className="text-left px-6 py-4 text-xs text-[#6b7280]">CATEGORY</th>
                <th className="text-left px-6 py-4 text-xs text-[#6b7280]">BENEFICIARY COUNT</th>
                <th className="text-left px-6 py-4 text-xs text-[#6b7280]">MSWDO STATUS</th>
                <th className="text-left px-6 py-4 text-xs text-[#6b7280]">LAST UPDATED</th>
                <th className="text-left px-6 py-4 text-xs text-[#6b7280]">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredLists.map((list, index) => (
                <motion.tr
                  key={list.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="border-t border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-[#111827]">{list.listName}</td>
                  <td className="px-6 py-4 text-sm text-[#6b7280]">{list.program}</td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-[#111827]">{list.count} beneficiaries</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs border ${getMswdoStatusColor(list.mswdoStatus)}`}>
                        {list.mswdoStatus === 'Acknowledged' && <CheckCircle className="w-3 h-3" />}
                        {list.mswdoStatus === 'Submitted' && <Clock className="w-3 h-3" />}
                        {list.mswdoStatus === 'Not Forwarded' && <Send className="w-3 h-3" />}
                        {list.mswdoStatus}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-[#6b7280]">{list.mswdoDate}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleViewDetails(list)}
                        className="p-2 border border-[#e5e7eb] rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors group"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4 text-[#6b7280] group-hover:text-blue-600 transition-colors" />
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleOpenDownloadModal(list)}
                        className="p-2 border border-[#e5e7eb] rounded-lg hover:bg-green-50 hover:border-green-300 transition-colors group"
                        title="Download List"
                      >
                        <Download className="w-4 h-4 text-[#6b7280] group-hover:text-green-600 transition-colors" />
                      </motion.button>
                      
                      {list.mswdoStatus === 'Not Forwarded' && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleOpenForwardModal(list)}
                          className="px-3 py-2 bg-[#1e3c72] text-white rounded-lg hover:bg-[#152d5a] transition-colors flex items-center gap-2 text-xs"
                          title="Forward to MSWDO"
                        >
                          <Send className="w-3 h-3" />
                          Forward to MSWDO
                        </motion.button>
                      )}
                      
                      {list.mswdoStatus === 'Acknowledged' && (
                        <div className="flex items-center gap-2 px-3 py-2 bg-green-50 border border-green-200 rounded-lg">
                          <CheckCircle className="w-3 h-3 text-green-600" />
                          <span className="text-xs text-green-700">Acknowledged</span>
                        </div>
                      )}
                      
                      {list.mswdoStatus === 'Submitted' && (
                        <div className="flex items-center gap-2 px-3 py-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <Clock className="w-3 h-3 text-yellow-600" />
                          <span className="text-xs text-yellow-700">Pending Review</span>
                        </div>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Info Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-xl border border-[#e5e7eb] p-6"
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-[#6b7280]">
            <p className="mb-2">
              <span className="text-[#111827]">How it works:</span> This page automatically displays all validated applicants grouped by their assistance program type.
            </p>
            <ul className="space-y-1 text-xs">
              <li>• <span className="text-[#111827]">View Details:</span> Click the eye icon to see the full list of beneficiaries</li>
              <li>• <span className="text-[#111827]">Download:</span> Export lists in PNG, JPG, or PDF format for documentation</li>
              <li>• <span className="text-[#111827]">Forward to MSWDO:</span> Submit lists for acknowledgement and further processing</li>
              <li>• <span className="text-[#111827]">Track Status:</span> Monitor MSWDO acknowledgement status in real-time</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Download Modal */}
      <DownloadModal
        isOpen={downloadModalOpen}
        list={listToDownload}
        onClose={() => setDownloadModalOpen(false)}
        onDownload={handleDownload}
      />

      {/* Forward Modal */}
      <ForwardModal
        isOpen={forwardModalOpen}
        list={listToForward}
        onClose={() => setForwardModalOpen(false)}
        onConfirm={handleForwardToMSWDO}
      />

      {/* Beneficiary Details Modal */}
      <BeneficiaryDetailsModal
        isOpen={beneficiaryDetailsModalOpen}
        list={listToViewDetails}
        onClose={() => setBeneficiaryDetailsModalOpen(false)}
      />
    </div>
  );
}