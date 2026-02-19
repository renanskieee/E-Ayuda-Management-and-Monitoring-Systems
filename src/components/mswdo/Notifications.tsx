import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Clock, Users, MessageSquare, CheckCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface NotificationLog {
  id: string;
  program: string;
  barangay: string;
  message: string;
  timestamp: string;
  recipients: number;
}

export function Notifications() {
  const [program, setProgram] = useState('Student');
  const [barangay, setBarangay] = useState('Poblacion');
  const [message, setMessage] = useState('Please go to the venue now for release.');
  const [logs, setLogs] = useState<NotificationLog[]>([
    {
      id: '1',
      program: 'Student',
      barangay: 'Poblacion',
      message: 'Please go to the venue for release.',
      timestamp: '10/21/2025, 9:38:55 PM',
      recipients: 30,
    },
    {
      id: '2',
      program: 'undefined',
      barangay: 'undefined',
      message: 'Your aid (Student) has been released on 10/21/2025',
      timestamp: '10/21/2025, 9:28:02 PM',
      recipients: 1,
    },
    {
      id: '3',
      program: 'undefined',
      barangay: 'undefined',
      message: 'Your aid (Student) has been released on 10/21/2025',
      timestamp: '10/21/2025, 9:26:23 PM',
      recipients: 1,
    },
  ]);

  const programs = ['Student', 'Farmers', 'Senior Citizen', 'PWD', 'Solo Parent'];
  const barangays = ['Poblacion', 'San Isidro', 'Santa Cruz', 'Barangay 1', 'Barangay 2'];

  const handleSendNotification = () => {
    if (!message.trim()) {
      toast.error('Message is required', {
        description: 'Please enter a message to send',
      });
      return;
    }

    // Calculate random recipients based on program and barangay
    const recipientCount = Math.floor(Math.random() * 50) + 10;

    // Create new log entry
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

    const newLog: NotificationLog = {
      id: Date.now().toString(),
      program,
      barangay,
      message,
      timestamp,
      recipients: recipientCount,
    };

    setLogs([newLog, ...logs]);

    toast.success('Notification Sent!', {
      description: `Message sent to ${recipientCount} recipients in ${barangay} (${program})`,
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-[#1f2937] text-2xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          Notifications
        </h1>
        <p className="text-[#4b5563] text-[13px]" style={{ fontFamily: 'Open Sans' }}>
          Send post-release confirmation messages (Simulated)
        </p>
      </div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-sm border border-black p-6"
      >
        {/* Message Composer */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          {/* Program Selector */}
          <div className="w-full sm:w-auto">
            <select
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              className="w-full sm:w-[161px] px-5 py-3 border border-[#d1d5db] rounded-2xl text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              style={{ fontFamily: 'Open Sans' }}
            >
              {programs.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {/* Barangay Selector */}
          <div className="w-full sm:w-auto">
            <select
              value={barangay}
              onChange={(e) => setBarangay(e.target.value)}
              className="w-full sm:w-[161px] px-5 py-3 border border-[#d1d5db] rounded-2xl text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              style={{ fontFamily: 'Open Sans' }}
            >
              {barangays.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          {/* Message Input */}
          <div className="flex-1 min-w-[300px]">
            <input
              type="text"
              placeholder="Please go to the venue now for release."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-5 py-3 border border-[#d1d5db] rounded-2xl text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500"
              style={{ fontFamily: 'Open Sans' }}
            />
          </div>

          {/* Send Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSendNotification}
            className="bg-[#1e3c72] text-white px-6 py-3 rounded-lg hover:bg-[#152d5a] transition-colors text-[16px]"
            style={{ fontFamily: 'Poppins', fontWeight: 700 }}
          >
            Verify
          </motion.button>
        </div>

        {/* Sent Logs Section */}
        <div className="mt-8">
          <h3 className="text-[#1f2937] text-[18px] mb-4" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
            Sent Logs
          </h3>

          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
            {logs.map((log, index) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="pb-4 border-b border-[#e5e7eb] last:border-b-0"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-[#1f2937] text-[14px] mb-1" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                      {log.program} • {log.barangay}
                    </p>
                    <p className="text-[#6b7280] text-[12px]" style={{ fontFamily: 'Open Sans' }}>
                      {log.timestamp} — {log.recipients} recipients
                    </p>
                  </div>
                </div>
                <p className="text-[#374151] text-[13px] mt-2" style={{ fontFamily: 'Open Sans' }}>
                  {log.message}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Quick Templates */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-sm p-6 border border-[#e5e7eb]"
      >
        <h3 className="text-[#1f2937] text-lg mb-4" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          Quick Message Templates
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setMessage('Please go to the venue now for release.')}
            className="p-3 border border-[#e5e7eb] rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all text-left"
          >
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#1e3c72] mt-1 flex-shrink-0" />
              <div>
                <p className="text-[#1f2937] text-[13px]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                  Venue Release Notice
                </p>
                <p className="text-[#6b7280] text-[12px] mt-1" style={{ fontFamily: 'Open Sans' }}>
                  "Please go to the venue now for release."
                </p>
              </div>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setMessage('Your aid has been released. Please claim within 7 days.')}
            className="p-3 border border-[#e5e7eb] rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all text-left"
          >
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#1e3c72] mt-1 flex-shrink-0" />
              <div>
                <p className="text-[#1f2937] text-[13px]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                  Release Confirmation
                </p>
                <p className="text-[#6b7280] text-[12px] mt-1" style={{ fontFamily: 'Open Sans' }}>
                  "Your aid has been released. Please claim within 7 days."
                </p>
              </div>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setMessage('Your application is currently being processed. Please wait for further updates.')}
            className="p-3 border border-[#e5e7eb] rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all text-left"
          >
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#1e3c72] mt-1 flex-shrink-0" />
              <div>
                <p className="text-[#1f2937] text-[13px]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                  Processing Update
                </p>
                <p className="text-[#6b7280] text-[12px] mt-1" style={{ fontFamily: 'Open Sans' }}>
                  "Your application is currently being processed. Please wait for further updates."
                </p>
              </div>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setMessage('Reminder: Bring valid ID and supporting documents when claiming your aid.')}
            className="p-3 border border-[#e5e7eb] rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all text-left"
          >
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#1e3c72] mt-1 flex-shrink-0" />
              <div>
                <p className="text-[#1f2937] text-[13px]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                  Requirements Reminder
                </p>
                <p className="text-[#6b7280] text-[12px] mt-1" style={{ fontFamily: 'Open Sans' }}>
                  "Reminder: Bring valid ID and supporting documents when claiming your aid."
                </p>
              </div>
            </div>
          </motion.button>
        </div>
      </motion.div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-[#1e3c72] to-[#2952a3] rounded-xl shadow-lg p-6 text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <MessageSquare className="w-8 h-8 text-blue-200" />
            <span className="text-2xl" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
              {logs.length}
            </span>
          </div>
          <p className="text-[14px]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
            Total Messages Sent
          </p>
          <p className="text-[12px] text-blue-200 mt-1" style={{ fontFamily: 'Open Sans' }}>
            All notification logs
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-r from-[#22c55e] to-[#16a34a] rounded-xl shadow-lg p-6 text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-green-200" />
            <span className="text-2xl" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
              {logs.reduce((sum, log) => sum + log.recipients, 0)}
            </span>
          </div>
          <p className="text-[14px]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
            Total Recipients Reached
          </p>
          <p className="text-[12px] text-green-200 mt-1" style={{ fontFamily: 'Open Sans' }}>
            Across all programs
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-r from-[#f59e0b] to-[#d97706] rounded-xl shadow-lg p-6 text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 text-amber-200" />
            <span className="text-2xl" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
              {logs.length > 0 ? logs[0].timestamp.split(',')[0] : 'N/A'}
            </span>
          </div>
          <p className="text-[14px]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
            Last Message Sent
          </p>
          <p className="text-[12px] text-amber-200 mt-1" style={{ fontFamily: 'Open Sans' }}>
            Most recent notification
          </p>
        </motion.div>
      </div>
    </div>
  );
}