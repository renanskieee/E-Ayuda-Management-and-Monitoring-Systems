import { motion } from 'motion/react';
import { useState } from 'react';
import { Save, Bell, Shield, Database, Mail, User } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function Settings() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(true);
  const [autoVerification, setAutoVerification] = useState(true);
  const [duplicateCheck, setDuplicateCheck] = useState(true);
  const [requireApproval, setRequireApproval] = useState(true);

  const [adminName, setAdminName] = useState('LGU-MSWDO Administrator');
  const [adminEmail, setAdminEmail] = useState('admin@lgu-mswdo.gov.ph');
  const [officeContact, setOfficeContact] = useState('+63 912 345 6789');

  const handleSaveSettings = () => {
    toast.success('Settings saved successfully', {
      description: 'Your changes have been applied',
    });
  };

  const handleResetSettings = () => {
    toast.info('Settings reset to default', {
      description: 'All settings have been restored to default values',
    });
  };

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
              System Settings
            </h1>
            <p 
              className="text-[#4b5563]"
              style={{ 
                fontFamily: 'Poppins',
                fontSize: '16px',
                lineHeight: '24px'
              }}
            >
              Configure system preferences and notification settings
            </p>
          </div>

          <div className="space-y-6">
            {/* Account Information */}
            <div className="border border-[#e5e7eb] rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <User className="w-5 h-5 text-[#1e3c72]" />
                <h2 
                  className="text-[#1f2937]"
                  style={{ 
                    fontFamily: 'Poppins', 
                    fontWeight: 600,
                    fontSize: '18px',
                    lineHeight: '28px'
                  }}
                >
                  Account Information
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[#374151] text-sm mb-2" style={{ fontFamily: 'Poppins', fontWeight: 500 }}>
                    Administrator Name
                  </label>
                  <input
                    type="text"
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                    className="w-full border border-[#d1d5db] rounded-lg px-4 py-2 text-sm"
                    style={{ fontFamily: 'Poppins' }}
                  />
                </div>

                <div>
                  <label className="block text-[#374151] text-sm mb-2" style={{ fontFamily: 'Poppins', fontWeight: 500 }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    className="w-full border border-[#d1d5db] rounded-lg px-4 py-2 text-sm"
                    style={{ fontFamily: 'Poppins' }}
                  />
                </div>

                <div>
                  <label className="block text-[#374151] text-sm mb-2" style={{ fontFamily: 'Poppins', fontWeight: 500 }}>
                    Office Contact Number
                  </label>
                  <input
                    type="tel"
                    value={officeContact}
                    onChange={(e) => setOfficeContact(e.target.value)}
                    className="w-full border border-[#d1d5db] rounded-lg px-4 py-2 text-sm"
                    style={{ fontFamily: 'Poppins' }}
                  />
                </div>
              </div>
            </div>

            {/* Notification Settings */}
            <div className="border border-[#e5e7eb] rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Bell className="w-5 h-5 text-[#1e3c72]" />
                <h2 
                  className="text-[#1f2937]"
                  style={{ 
                    fontFamily: 'Poppins', 
                    fontWeight: 600,
                    fontSize: '18px',
                    lineHeight: '28px'
                  }}
                >
                  Notification Settings
                </h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#1f2937] text-sm mb-1" style={{ fontFamily: 'Poppins', fontWeight: 500 }}>
                      Email Notifications
                    </p>
                    <p className="text-[#6b7280] text-xs" style={{ fontFamily: 'Poppins' }}>
                      Send email notifications to barangay staff
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={emailNotifications}
                      onChange={(e) => setEmailNotifications(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1e3c72]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#1f2937] text-sm mb-1" style={{ fontFamily: 'Poppins', fontWeight: 500 }}>
                      SMS Notifications
                    </p>
                    <p className="text-[#6b7280] text-xs" style={{ fontFamily: 'Poppins' }}>
                      Send SMS alerts for urgent updates
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={smsNotifications}
                      onChange={(e) => setSmsNotifications(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1e3c72]"></div>
                  </label>
                </div>
              </div>
            </div>

            {/* Verification Settings */}
            <div className="border border-[#e5e7eb] rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-[#1e3c72]" />
                <h2 
                  className="text-[#1f2937]"
                  style={{ 
                    fontFamily: 'Poppins', 
                    fontWeight: 600,
                    fontSize: '18px',
                    lineHeight: '28px'
                  }}
                >
                  Verification & Security
                </h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#1f2937] text-sm mb-1" style={{ fontFamily: 'Poppins', fontWeight: 500 }}>
                      Automated Verification
                    </p>
                    <p className="text-[#6b7280] text-xs" style={{ fontFamily: 'Poppins' }}>
                      Run auto-checks on imported applicant lists
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoVerification}
                      onChange={(e) => setAutoVerification(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1e3c72]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#1f2937] text-sm mb-1" style={{ fontFamily: 'Poppins', fontWeight: 500 }}>
                      Duplicate Detection
                    </p>
                    <p className="text-[#6b7280] text-xs" style={{ fontFamily: 'Poppins' }}>
                      Automatically flag potential duplicate entries
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={duplicateCheck}
                      onChange={(e) => setDuplicateCheck(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1e3c72]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#1f2937] text-sm mb-1" style={{ fontFamily: 'Poppins', fontWeight: 500 }}>
                      Require Manual Approval
                    </p>
                    <p className="text-[#6b7280] text-xs" style={{ fontFamily: 'Poppins' }}>
                      All applications must be manually approved
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={requireApproval}
                      onChange={(e) => setRequireApproval(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1e3c72]"></div>
                  </label>
                </div>
              </div>
            </div>

            {/* Data Management */}
            <div className="border border-[#e5e7eb] rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Database className="w-5 h-5 text-[#1e3c72]" />
                <h2 
                  className="text-[#1f2937]"
                  style={{ 
                    fontFamily: 'Poppins', 
                    fontWeight: 600,
                    fontSize: '18px',
                    lineHeight: '28px'
                  }}
                >
                  Data Management
                </h2>
              </div>

              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full bg-blue-50 text-blue-700 px-4 py-3 rounded-lg text-sm border border-blue-200 text-left"
                  style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                >
                  Export All Data (CSV)
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full bg-yellow-50 text-yellow-700 px-4 py-3 rounded-lg text-sm border border-yellow-200 text-left"
                  style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                >
                  Archive Old Records
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full bg-red-50 text-red-700 px-4 py-3 rounded-lg text-sm border border-red-200 text-left"
                  style={{ fontFamily: 'Poppins', fontWeight: 600 }}
                >
                  Clear All Cache
                </motion.button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4 border-t border-[#e5e7eb]">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSaveSettings}
                className="flex-1 bg-[#1e3c72] text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2"
                style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '16px' }}
              >
                <Save className="w-5 h-5" />
                Save Changes
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleResetSettings}
                className="bg-white border border-[#d1d5db] text-[#374151] px-6 py-3 rounded-lg"
                style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '16px' }}
              >
                Reset to Default
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
