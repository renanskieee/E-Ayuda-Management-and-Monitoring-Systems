import { Home, FileText, CheckCircle, MessageSquare, Calendar, Settings, LogOut, Shield, DollarSign } from 'lucide-react';
import { motion } from 'motion/react';

interface LguMswdoSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function LguMswdoSidebar({ activeTab, onTabChange }: LguMswdoSidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'received-lists', label: 'Received Lists', icon: FileText },
    { id: 'validation-center', label: 'Validation Center', icon: Shield },
    { id: 'feedback-returned', label: 'Feedback/ Returned', icon: MessageSquare },
    { id: 'approval-scheduling', label: 'Approval & Scheduling', icon: Calendar },
    { id: 'payout-schedules', label: 'Payout Schedules', icon: DollarSign },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="fixed left-0 top-20 h-[calc(100vh-5rem)] w-64 bg-white border-r border-[#e5e7eb] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_10px_15px_0px_rgba(0,0,0,0.1)] z-40">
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
              style={{ 
                fontFamily: 'Poppins', 
                fontWeight: 500,
                fontSize: '16px',
                lineHeight: '24px'
              }}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </motion.button>
          );
        })}

        {/* Logout Button */}
        <div className="pt-4 mt-4 border-t border-[#e5e7eb]">
          <motion.button
            onClick={() => onTabChange('logout')}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#dc2626] hover:bg-red-50 transition-all"
            style={{ 
              fontFamily: 'Poppins', 
              fontWeight: 500,
              fontSize: '16px',
              lineHeight: '24px'
            }}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Logout</span>
          </motion.button>
        </div>
      </nav>
    </aside>
  );
}