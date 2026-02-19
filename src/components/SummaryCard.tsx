import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface SummaryCardProps {
  title: string;
  count: number;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  iconBgColor: string;
  delay?: number;
  onClick?: () => void;
}

export function SummaryCard({
  title,
  count,
  icon: Icon,
  color,
  bgColor,
  iconBgColor,
  delay = 0,
  onClick,
}: SummaryCardProps) {
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    const duration = 1000; // 1 second
    const steps = 30;
    const increment = count / steps;
    const stepDuration = duration / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= count) {
        setDisplayCount(count);
        clearInterval(timer);
      } else {
        setDisplayCount(Math.floor(current));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [count]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
      className={`${bgColor} rounded-xl p-6 cursor-pointer transition-shadow`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className={`text-sm ${color} opacity-90 mb-2`}>{title}</p>
          <motion.p
            key={displayCount}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="text-white text-3xl"
          >
            {displayCount.toLocaleString()}
          </motion.p>
        </div>
        <div className={`${iconBgColor} p-3 rounded-lg`}>
          <Icon className={`w-6 h-6 ${color}`} />
        </div>
      </div>
    </motion.div>
  );
}
