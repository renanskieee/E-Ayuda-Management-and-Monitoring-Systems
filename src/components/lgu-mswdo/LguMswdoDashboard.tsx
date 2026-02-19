import { motion } from 'motion/react';
import { Users, CheckCircle, Clock, AlertTriangle, Download, Send } from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';

export function LguMswdoDashboard() {
  const [counts, setCounts] = useState({
    totalReceived: 0,
    autoVerified: 0,
    pendingReview: 0,
    flaggedDuplication: 0,
  });

  // Count-up animation
  useEffect(() => {
    const targets = {
      totalReceived: 10,
      autoVerified: 5,
      pendingReview: 0,
      flaggedDuplication: 2,
    };

    const duration = 1500;
    const steps = 60;
    const interval = duration / steps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounts({
        totalReceived: Math.floor(targets.totalReceived * progress),
        autoVerified: Math.floor(targets.autoVerified * progress),
        pendingReview: Math.floor(targets.pendingReview * progress),
        flaggedDuplication: Math.floor(targets.flaggedDuplication * progress),
      });

      if (currentStep >= steps) {
        setCounts(targets);
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const metrics = [
    {
      title: 'Total Received Applicants',
      value: counts.totalReceived,
      subtitle: 'All Barangay Imported',
      color: '#3b82f6',
      textColor: '#dbeafe',
      icon: Users,
    },
    {
      title: 'Auto Verified',
      value: counts.autoVerified,
      subtitle: 'Auto- Verified',
      color: '#f97316',
      textColor: '#ffedd5',
      icon: CheckCircle,
    },
    {
      title: 'Pending Review',
      value: counts.pendingReview,
      subtitle: 'Needs Manual Action',
      color: '#22c55e',
      textColor: '#dcfce7',
      icon: Clock,
    },
    {
      title: 'Flagged Duplication',
      value: counts.flaggedDuplication,
      subtitle: 'Possible Duplicate',
      color: '#ef4444',
      textColor: '#fee2e2',
      icon: AlertTriangle,
    },
  ];

  const handleExportCSV = () => {
    // Create CSV content with mock beneficiary data
    const csvHeaders = ['ID', 'Name', 'Barangay', 'Assistance Type', 'Status', 'Date Applied'];
    const csvData = [
      ['APP-001', 'Juan Dela Cruz', 'Barangay San Roque', 'Disaster Victim Assistance', 'Auto Verified', '01/01/2025'],
      ['APP-002', 'Maria Santos', 'Barangay Poblacion', 'Medical Assistance', 'Auto Verified', '01/02/2025'],
      ['APP-003', 'Pedro Reyes', 'Barangay Talipapa', 'Student Assistance', 'Auto Verified', '01/02/2025'],
      ['APP-004', 'Ana Lopez', 'Barangay San Roque', 'Farmer Aid', 'Auto Verified', '01/03/2025'],
      ['APP-005', 'Roberto Cruz', 'Barangay Poblacion', 'Senior Citizen Aid', 'Auto Verified', '01/03/2025'],
      ['APP-006', 'Carmen Bautista', 'Barangay San Roque', 'Disaster Victim Assistance', 'Flagged', '01/04/2025'],
      ['APP-007', 'Francisco Alvarez', 'Barangay Talipapa', 'Medical Assistance', 'Flagged', '01/04/2025'],
      ['APP-008', 'Sofia Reyes', 'Barangay San Roque', 'Student Assistance', 'Pending', '01/05/2025'],
      ['APP-009', 'Miguel Torres', 'Barangay Poblacion', 'Farmer Aid', 'Pending', '01/05/2025'],
      ['APP-010', 'Isabella Cruz', 'Barangay Talipapa', 'Senior Citizen Aid', 'Pending', '01/05/2025'],
    ];

    const csvContent = [
      csvHeaders.join(','),
      ...csvData.map(row => row.join(','))
    ].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `beneficiaries_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success('Export Successful!', {
      description: `${counts.totalReceived} beneficiaries exported to CSV file`,
    });
  };

  const handleForward = () => {
    if (counts.autoVerified === 0) {
      toast.error('No Verified Beneficiaries', {
        description: 'There are no auto-verified beneficiaries to forward',
      });
      return;
    }

    if (counts.pendingReview > 0 || counts.flaggedDuplication > 0) {
      toast.warning('Review Pending Items', {
        description: `${counts.pendingReview + counts.flaggedDuplication} items still need review before forwarding`,
      });
      return;
    }

    // Simulate forwarding process
    toast.success('List Forwarded to MSWDO!', {
      description: `${counts.autoVerified} verified beneficiaries have been forwarded for disbursement`,
    });
  };

  return (
    <main className="ml-64 mt-20 p-6 min-h-screen bg-[#f9fafb]">
      <div className="max-w-[1172px]">
        {/* Main Container */}
        <div className="bg-white rounded-lg shadow-[0px_4px_2px_0px_rgba(0,0,0,0.25)] p-6">
          {/* Header Section */}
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
              Approval Dashboard
            </h1>
            <p 
              className="text-[#4b5563]"
              style={{ 
                fontFamily: 'Poppins',
                fontSize: '16px',
                lineHeight: '24px'
              }}
            >
              Summary of imported Barangay list and auto-check results
            </p>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-4 gap-5 mb-10">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-xl p-4 relative overflow-hidden h-[104px]"
                  style={{ backgroundColor: metric.color }}
                >
                  <div className="relative z-10">
                    <p 
                      className="mb-2"
                      style={{ 
                        fontFamily: 'Poppins',
                        color: metric.textColor,
                        fontSize: '14px',
                        lineHeight: '20px'
                      }}
                    >
                      {metric.title}
                    </p>
                    <p 
                      className="text-white mb-1"
                      style={{ 
                        fontFamily: 'Poppins', 
                        fontWeight: 700,
                        fontSize: '30px',
                        lineHeight: '36px'
                      }}
                    >
                      {metric.value}
                    </p>
                    <p 
                      className="text-[#dbeafe]"
                      style={{ 
                        fontFamily: 'Poppins',
                        fontSize: '12px',
                        lineHeight: '20px'
                      }}
                    >
                      {metric.subtitle}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Quick Actions Section */}
          <div className="pt-6 border-t border-[#e5e7eb]">
            <h2 
              className="text-[#1f2937] mb-6"
              style={{ 
                fontFamily: 'Poppins', 
                fontWeight: 700,
                fontSize: '24px',
                lineHeight: '32px'
              }}
            >
              Quick Actions
            </h2>
            
            <div className="flex gap-4 mb-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#1e3c72] text-white px-6 rounded-lg flex items-center gap-2 h-[55px]"
                style={{ 
                  fontFamily: 'Poppins', 
                  fontWeight: 700,
                  fontSize: '16px',
                  lineHeight: '24px'
                }}
                onClick={handleExportCSV}
              >
                <Download className="w-5 h-5" />
                Export Beneficiaries ( CSV )
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#c76b10] text-white px-6 rounded-lg flex items-center gap-2 h-[55px]"
                style={{ 
                  fontFamily: 'Poppins', 
                  fontWeight: 700,
                  fontSize: '16px',
                  lineHeight: '24px'
                }}
                onClick={handleForward}
              >
                <Send className="w-5 h-5" />
                Finalized &amp; Forward
              </motion.button>
            </div>

            <p 
              className="text-[#4b5563]"
              style={{ 
                fontFamily: 'Poppins',
                fontSize: '16px',
                lineHeight: '24px'
              }}
            >
              Tip: Import lists to populate review queue and run auto verification automatically
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}