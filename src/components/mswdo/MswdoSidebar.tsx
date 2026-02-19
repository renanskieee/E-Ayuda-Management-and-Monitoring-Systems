import { Home, FileText, MapPin, Receipt, QrCode, Settings, LogOut, FileCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface MswdoSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout: () => void;
}

export function MswdoSidebar({ activeTab, onTabChange, onLogout }: MswdoSidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'beneficiary-list', label: 'Final Beneficiary List', icon: FileText },
    { id: 'venue-queue', label: 'Venue & Queue', icon: MapPin },
    { id: 'disbursement', label: 'Disbursement Records', icon: Receipt },
    { id: 'qr-verification', label: 'QR Verification', icon: QrCode },
    { id: 'audit-liquidation', label: 'Audit & Liquidation', icon: FileCheck },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="fixed left-0 top-20 h-[calc(100vh-5rem)] w-64 bg-white border-r border-[#e5e7eb] shadow-md z-40">
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <motion.button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-[#1e3c72] text-white'
                  : 'text-[#374151] hover:bg-gray-50'
              }`}
              style={{ fontFamily: 'Poppins', fontWeight: 500 }}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </motion.button>
          );
        })}

        {/* Logout Button */}
        <div className="pt-4 mt-4 border-t border-[#e5e7eb]">
          <motion.button
            onClick={onLogout}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#dc2626] hover:bg-red-50 transition-all"
            style={{ fontFamily: 'Poppins', fontWeight: 500 }}
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </motion.button>
        </div>
      </nav>
    </aside>
  );
}