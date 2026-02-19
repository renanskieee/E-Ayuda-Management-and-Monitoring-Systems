import { useState } from 'react';
import { motion } from 'motion/react';
import { X, CheckCircle, AlertCircle } from 'lucide-react';

interface ActionConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (name: string) => void;
  actionType: 'verify' | 'authorize' | 'release';
  reference: string;
}

export function ActionConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  actionType,
  reference,
}: ActionConfirmationModalProps) {
  const [name, setName] = useState('');

  if (!isOpen) return null;

  const getTitle = () => {
    switch (actionType) {
      case 'verify':
        return 'Enter Verifier Name';
      case 'authorize':
        return 'Enter Treasurer Name';
      case 'release':
        return 'Enter Cashier Name';
    }
  };

  const getDescription = () => {
    switch (actionType) {
      case 'verify':
        return `Confirm document verification for ${reference}`;
      case 'authorize':
        return `Authorize fund release for ${reference}`;
      case 'release':
        return `Confirm cash disbursement for ${reference}`;
    }
  };

  const getColor = () => {
    switch (actionType) {
      case 'verify':
        return '#3b82f6';
      case 'authorize':
        return '#f97316';
      case 'release':
        return '#22c55e';
    }
  };

  const handleConfirm = () => {
    if (name.trim()) {
      onConfirm(name.trim());
      setName('');
    }
  };

  const handleCancel = () => {
    setName('');
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleCancel}
        className="fixed inset-0 bg-black/50 z-50"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-2xl shadow-2xl z-50"
      >
        {/* Close Button */}
        <button
          onClick={handleCancel}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-[#6b7280]" />
        </button>

        {/* Content */}
        <div className="p-8">
          {/* Icon and Title */}
          <div className="flex items-center gap-4 mb-6">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${getColor()}20` }}
            >
              <CheckCircle className="w-6 h-6" style={{ color: getColor() }} />
            </div>
            <div className="flex-1">
              <h2 className="text-[#1f2937] text-xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                {getTitle()}
              </h2>
              <p className="text-[#6b7280] text-sm" style={{ fontFamily: 'Open Sans' }}>
                {getDescription()}
              </p>
            </div>
          </div>

          {/* Input Field */}
          <div className="mb-6">
            <label className="block text-[#1f2937] text-sm mb-2" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
              Staff Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleConfirm()}
              placeholder="Enter your full name"
              className="w-full px-4 py-3 border-2 border-[#d1d5db] rounded-lg text-[#1f2937] placeholder:text-[#9ca3af] focus:border-[#3b82f6] focus:outline-none transition-colors"
              style={{ fontFamily: 'Open Sans' }}
              autoFocus
            />
            {name.trim() && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 text-xs text-[#22c55e] flex items-center gap-1"
                style={{ fontFamily: 'Open Sans' }}
              >
                <CheckCircle className="w-3 h-3" />
                Name entered successfully
              </motion.p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleConfirm}
              disabled={!name.trim()}
              className="flex-1 px-6 py-3 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              style={{
                backgroundColor: name.trim() ? getColor() : '#9ca3af',
                fontFamily: 'Poppins',
                fontWeight: 700,
              }}
            >
              Confirm
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCancel}
              className="flex-1 px-6 py-3 bg-white border-2 border-[#d1d5db] rounded-lg text-[#1f2937] hover:bg-gray-50 transition-colors"
              style={{ fontFamily: 'Poppins', fontWeight: 700 }}
            >
              Cancel
            </motion.button>
          </div>
        </div>
      </motion.div>
    </>
  );
}
