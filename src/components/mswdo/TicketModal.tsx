import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface TicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  beneficiary: {
    ref: string;
    name: string;
    barangay: string;
    program: string;
    queue: string;
  } | null;
}

export function TicketModal({ isOpen, onClose, beneficiary }: TicketModalProps) {
  if (!beneficiary) return null;

  const handlePrintTicket = () => {
    toast.loading('Generating ticket...');
    setTimeout(() => {
      toast.dismiss();
      toast.success('Ticket printed successfully!', {
        description: `Queue ticket for ${beneficiary.name}`,
      });
    }, 1500);
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 z-50"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white rounded-xl shadow-2xl z-50 overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors z-10"
        >
          <X className="w-5 h-5 text-[#6b7280]" />
        </button>

        {/* Ticket Content */}
        <div className="p-8">
          <div className="flex items-start gap-6">
            {/* Left Side - Queue Badge */}
            <div className="flex flex-col items-center gap-3">
              {/* Queue Number Badge */}
              <div 
                className="w-32 h-32 rounded-2xl flex flex-col items-center justify-center"
                style={{ backgroundColor: '#1e6b7f' }}
              >
                <div className="text-white text-4xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                  {beneficiary.queue}
                </div>
              </div>
              
              {/* Reference Number */}
              <div 
                className="px-4 py-2 rounded-lg text-white text-center"
                style={{ backgroundColor: '#1e6b7f' }}
              >
                <div className="text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                  {beneficiary.ref}
                </div>
              </div>
            </div>

            {/* Right Side - Beneficiary Info */}
            <div className="flex-1">
              <h2 className="text-[#1f2937] text-2xl mb-2" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                {beneficiary.name}
              </h2>
              
              <p className="text-[#6b7280] mb-4" style={{ fontFamily: 'Poppins' }}>
                {beneficiary.program} • {beneficiary.barangay}
              </p>

              {/* QR Code Info */}
              <div className="bg-[#f3f4f6] p-4 rounded-lg mb-6">
                <p className="text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                  QR: QR|{beneficiary.ref}|{beneficiary.barangay}|{beneficiary.program}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handlePrintTicket}
                  className="px-6 py-2.5 rounded-lg text-white"
                  style={{ backgroundColor: '#1e6b7f', fontFamily: 'Poppins', fontWeight: 600 }}
                >
                  Print Ticket (Sim)
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="px-6 py-2.5 bg-white border border-[#d1d5db] rounded-lg text-[#1f2937]"
                  style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                >
                  Close
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}