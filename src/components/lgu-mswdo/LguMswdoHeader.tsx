import imgImage13 from "figma:asset/7fb9b9e8a01e4cccd0da1e0651c83f5c8f58495b.png";
import img56649452617665650706857908900391113392313279NFotor202510142358531 from "figma:asset/fc9d1eb234abc48a2a6470edbfc1d7adb0e42d1f.png";
import imgEAyudaLogo2 from "figma:asset/5987c27ae3de3d633f255947c8a95e527c755fee.png";
import { useState, useRef, useEffect } from 'react';
import { Bell, ChevronDown, User, Mail, Shield, Phone, MapPin, Calendar, X, LogOut, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner@2.0.3';

interface Notification {
  id: string;
  message: string;
  time: string;
  read: boolean;
}

interface LguMswdoHeaderProps {
  onLogout: () => void;
}

interface ProfileSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userRole: string;
}

interface LogoutConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

function ProfileSettingsModal({ isOpen, onClose, userRole }: ProfileSettingsModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: 'Juan Dela Cruz',
    email: 'lgu@mswdo.gov.ph',
    phone: '+63 917 234 5678',
    position: userRole,
    office: 'LGU-MSWDO San Pascual',
    address: 'Municipal Hall, San Pascual, Batangas',
    joinedDate: 'January 10, 2024'
  });

  const handleSave = () => {
    setIsEditing(false);
    toast.success('Profile Updated', {
      description: 'Your profile settings have been saved successfully.',
    });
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
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-[101]"
          >
            <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="p-6 bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg">Profile Settings</h3>
                      <p className="text-sm text-blue-100">Manage your account information</p>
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

              {/* Profile Picture Section */}
              <div className="p-6 border-b border-[#e5e7eb] bg-gradient-to-r from-blue-50 to-cyan-50">
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <img 
                      src={img56649452617665650706857908900391113392313279NFotor202510142358531} 
                      alt="Profile" 
                      className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                    <div className="absolute bottom-0 right-0 w-8 h-8 bg-green-500 rounded-full border-4 border-white"></div>
                  </div>
                  <div>
                    <h4 className="text-xl text-[#111827] mb-1">{formData.fullName}</h4>
                    <p className="text-[#6b7280] mb-2">{formData.position}</p>
                    <button className="text-sm text-blue-600 hover:text-blue-700 transition-colors">
                      Change Profile Picture
                    </button>
                  </div>
                </div>
              </div>

              {/* Form Content */}
              <div className="p-6 max-h-96 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-sm text-[#6b7280] mb-2">
                      <User className="w-4 h-4 inline mr-2" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      disabled={!isEditing}
                      className="w-full px-4 py-2 border border-[#e5e7eb] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm text-[#6b7280] mb-2">
                      <Mail className="w-4 h-4 inline mr-2" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      disabled={!isEditing}
                      className="w-full px-4 py-2 border border-[#e5e7eb] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm text-[#6b7280] mb-2">
                      <Phone className="w-4 h-4 inline mr-2" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      disabled={!isEditing}
                      className="w-full px-4 py-2 border border-[#e5e7eb] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
                    />
                  </div>

                  {/* Position */}
                  <div>
                    <label className="block text-sm text-[#6b7280] mb-2">
                      <Shield className="w-4 h-4 inline mr-2" />
                      Position
                    </label>
                    <input
                      type="text"
                      value={formData.position}
                      disabled
                      className="w-full px-4 py-2 border border-[#e5e7eb] rounded-lg bg-gray-50 text-gray-500"
                    />
                  </div>

                  {/* Office */}
                  <div>
                    <label className="block text-sm text-[#6b7280] mb-2">
                      <MapPin className="w-4 h-4 inline mr-2" />
                      Office
                    </label>
                    <input
                      type="text"
                      value={formData.office}
                      disabled
                      className="w-full px-4 py-2 border border-[#e5e7eb] rounded-lg bg-gray-50 text-gray-500"
                    />
                  </div>

                  {/* Joined Date */}
                  <div>
                    <label className="block text-sm text-[#6b7280] mb-2">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Joined Date
                    </label>
                    <input
                      type="text"
                      value={formData.joinedDate}
                      disabled
                      className="w-full px-4 py-2 border border-[#e5e7eb] rounded-lg bg-gray-50 text-gray-500"
                    />
                  </div>
                </div>

                {/* Address - Full Width */}
                <div className="mt-4">
                  <label className="block text-sm text-[#6b7280] mb-2">
                    <MapPin className="w-4 h-4 inline mr-2" />
                    Office Address
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    disabled={!isEditing}
                    className="w-full px-4 py-2 border border-[#e5e7eb] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
                  />
                </div>
              </div>

              {/* Footer Actions */}
              <div className="p-6 border-t border-[#e5e7eb] bg-[#f9fafb] flex items-center justify-end gap-3">
                {!isEditing ? (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={onClose}
                      className="px-4 py-2 text-[#374151] hover:bg-white rounded-lg transition-colors border border-[#e5e7eb]"
                    >
                      Close
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setIsEditing(true)}
                      className="px-4 py-2 bg-[#1e3c72] text-white rounded-lg hover:bg-[#152d5a] transition-colors"
                    >
                      Edit Profile
                    </motion.button>
                  </>
                ) : (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 text-[#374151] hover:bg-white rounded-lg transition-colors border border-[#e5e7eb]"
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleSave}
                      className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                    >
                      Save Changes
                    </motion.button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function LogoutConfirmModal({ isOpen, onClose, onConfirm }: LogoutConfirmModalProps) {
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
              <div className="p-6 bg-gradient-to-r from-red-500 to-rose-500 text-white">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <LogOut className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg">Confirm Logout</h3>
                    <p className="text-sm text-red-100">Are you sure you want to log out?</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-amber-800">
                    <p className="font-medium mb-1">Important:</p>
                    <ul className="space-y-1 text-xs">
                      <li>• Any unsaved changes will be lost</li>
                      <li>• You will need to log in again to access the system</li>
                      <li>• Active sessions will be terminated</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="p-6 border-t border-[#e5e7eb] bg-[#f9fafb] flex items-center justify-end gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="px-4 py-2 text-[#374151] hover:bg-white rounded-lg transition-colors border border-[#e5e7eb]"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onConfirm}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Yes, Logout
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function LguMswdoHeader({ onLogout }: LguMswdoHeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: '1', message: 'New beneficiary list received from Barangay A', time: '10 minutes ago', read: false },
    { id: '2', message: 'Auto-verification completed for 45 applications', time: '1 hour ago', read: false },
    { id: '3', message: 'Approval scheduling update required', time: '3 hours ago', read: false },
  ]);

  const notifRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleProfileSettings = () => {
    setShowProfileModal(true);
    setShowUserMenu(false);
  };

  const handleHelpSupport = () => {
    setShowUserMenu(false);
    toast.info('Help & Support', {
      description: 'Opening help documentation...',
    });
  };

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
    setShowUserMenu(false);
  };

  const handleLogoutConfirm = () => {
    toast.success('Logged Out Successfully', {
      description: 'You have been logged out. Redirecting to login...',
    });
    
    setTimeout(() => {
      onLogout();
    }, 1500);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-[#1e3c72] border-b border-[#e5e7eb] shadow-sm h-20 z-50">
      <div className="h-full flex items-center justify-between px-4">
        {/* Logo and Title */}
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full overflow-hidden pointer-events-none">
            <img 
              src={imgEAyudaLogo2} 
              alt="E-Ayuda Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <h1 
            className="text-white text-xl"
            style={{ fontFamily: 'Poppins', fontWeight: 700 }}
          >
            E-Ayuda - LGU-MSWDO Approval & Scheduling
          </h1>
        </div>

        {/* Right Section - Notifications and User */}
        <div className="flex items-center gap-4">
          {/* Notification Bell */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowUserMenu(false);
              }}
              className="relative p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <Bell className={`w-6 h-6 text-white ${unreadCount > 0 ? 'animate-shake' : ''}`} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#ef4444] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Dropdown */}
            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-[#e5e7eb] overflow-hidden"
                >
                  <div className="p-4 border-b border-[#e5e7eb]">
                    <h3 className="text-[#111827]">Notifications</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-4 border-b border-[#e5e7eb] hover:bg-[#f9fafb] cursor-pointer transition-colors ${
                          !notif.read ? 'bg-blue-50' : ''
                        }`}
                        onClick={() => {
                          setNotifications(notifications.map(n => 
                            n.id === notif.id ? { ...n, read: true } : n
                          ));
                        }}
                      >
                        <p className="text-sm text-[#111827]">{notif.message}</p>
                        <p className="text-xs text-[#6b7280] mt-1">{notif.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 text-center border-t border-[#e5e7eb]">
                    <button className="text-sm text-[#3b82f6] hover:underline">
                      View all notifications
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Menu */}
          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => {
                setShowUserMenu(!showUserMenu);
                setShowNotifications(false);
              }}
              className="flex items-center gap-2 hover:bg-white/10 rounded-lg p-2 transition-colors"
            >
              <img 
                src={img56649452617665650706857908900391113392313279NFotor202510142358531} 
                alt="User" 
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="hidden md:block text-left">
                <p className="text-white text-sm" style={{ fontFamily: 'Poppins', fontWeight: 500 }}>Local Gov. Unit</p>
              </div>
              <ChevronDown className="w-4 h-4 text-white hidden md:block" />
            </button>

            {/* User Menu Dropdown */}
            <AnimatePresence>
              {showUserMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-[#e5e7eb] overflow-hidden"
                >
                  <div className="p-3 border-b border-[#e5e7eb]">
                    <p className="text-sm text-[#111827]" style={{ fontFamily: 'Poppins', fontWeight: 500 }}>Local Gov. Unit</p>
                    <p className="text-xs text-[#6b7280]">lgu@mswdo.gov.ph</p>
                  </div>
                  <button 
                    onClick={handleProfileSettings}
                    className="w-full text-left px-4 py-2 text-sm text-[#111827] hover:bg-[#f9fafb] transition-colors"
                  >
                    Profile Settings
                  </button>
                  <button 
                    onClick={handleHelpSupport}
                    className="w-full text-left px-4 py-2 text-sm text-[#111827] hover:bg-[#f9fafb] transition-colors"
                  >
                    Help & Support
                  </button>
                  <div className="border-t border-[#e5e7eb]">
                    <button 
                      onClick={handleLogoutClick}
                      className="w-full text-left px-4 py-2 text-sm text-[#dc2626] hover:bg-red-50 transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Background Image (hidden overflow) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <img 
          src={imgImage13} 
          alt="" 
          className="absolute right-0 top-0 w-auto h-full object-cover opacity-0"
        />
      </div>

      {/* Profile Settings Modal */}
      <ProfileSettingsModal 
        isOpen={showProfileModal} 
        onClose={() => setShowProfileModal(false)} 
        userRole="LGU-MSWDO Administrator"
      />

      {/* Logout Confirm Modal */}
      <LogoutConfirmModal 
        isOpen={showLogoutModal} 
        onClose={() => setShowLogoutModal(false)} 
        onConfirm={handleLogoutConfirm}
      />
    </header>
  );
}