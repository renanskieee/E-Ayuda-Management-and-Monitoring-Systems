import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Download } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface StatCardProps {
  title: string;
  value: string | number;
  bgColor: string;
  textColor: string;
}

function StatCard({ title, value, bgColor, textColor }: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const numValue = typeof value === 'string' ? 0 : value;
    let start = 0;
    const duration = 1000;
    const increment = numValue / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= numValue) {
        setDisplayValue(numValue);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className={`${bgColor} rounded-xl p-6 cursor-pointer transition-shadow hover:shadow-lg`}
    >
      <p className={`${textColor} text-sm mb-2`} style={{ fontFamily: 'Poppins' }}>
        {title}
      </p>
      <p className="text-white text-3xl" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
        {typeof value === 'string' ? value : displayValue}
      </p>
    </motion.div>
  );
}

export function MswdoDashboard() {
  const handleExport = () => {
    toast.loading('Generating CSV file...');
    setTimeout(() => {
      toast.dismiss();
      toast.success('Export successful!', {
        description: 'Beneficiary list has been downloaded',
      });
    }, 2000);
  };

  // Data for Distribution by Barangay
  const barangayData = [
    { name: 'Barangay San Jose', beneficiaries: 245, amount: 612500 },
    { name: 'Barangay Santa Cruz', beneficiaries: 198, amount: 495000 },
    { name: 'Barangay Del Pilar', beneficiaries: 312, amount: 780000 },
    { name: 'Barangay Poblacion', beneficiaries: 287, amount: 717500 },
    { name: 'Barangay San Roque', beneficiaries: 165, amount: 412500 },
    { name: 'Barangay Maligaya', beneficiaries: 230, amount: 575000 },
  ];

  // Data for Distribution by Program
  const programData = [
    { name: 'Medical Assistance', value: 485, amount: 970000, color: '#3b82f6' },
    { name: 'Educational Support', value: 312, amount: 624000, color: '#22c55e' },
    { name: 'Food Assistance', value: 428, amount: 428000, color: '#f97316' },
    { name: 'Financial Aid', value: 412, amount: 824000, color: '#ef4444' },
  ];

  const COLORS = ['#3b82f6', '#22c55e', '#f97316', '#ef4444'];

  return (
    <div className="max-w-7xl mx-auto space-y-6 pt-32 pb-8">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-[#1f2937] text-2xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          Payout Dashboard
        </h1>
        <p className="text-[#4b5563]" style={{ fontFamily: 'Poppins' }}>
          Overview of assistance statistics and recent applications
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Funds ( Allocated )"
          value="₱ 2,458,500"
          bgColor="bg-[#3b82f6]"
          textColor="text-[#dbeafe]"
        />
        <StatCard
          title="Waiting in Queue"
          value={342}
          bgColor="bg-[#f97316]"
          textColor="text-[#ffedd5]"
        />
        <StatCard
          title="Currently Verified / For Release"
          value={156}
          bgColor="bg-[#22c55e]"
          textColor="text-[#dcfce7]"
        />
        <StatCard
          title="Released or Paid"
          value={1139}
          bgColor="bg-[#ef4444]"
          textColor="text-[#fee2e2]"
        />
      </div>

      {/* Export Button */}
      <div className="flex justify-end">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleExport}
          className="bg-[#1e3c72] text-[#fee2e2] px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-[#152d5a] transition-colors"
          style={{ fontFamily: 'Poppins', fontWeight: 700 }}
        >
          <Download className="w-5 h-5" />
          Export all beneficiaries (CSV)
        </motion.button>
      </div>

      {/* Analytics Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-[#e5e7eb]">
          <h2 className="text-[#1f2937] text-xl" style={{ fontFamily: 'Poppins', fontWeight: 700 }}>
            Analytics
          </h2>
          <p className="text-[#6b7280] text-sm" style={{ fontFamily: 'Poppins' }}>
            Distribution by barangay & program (counts and amounts)
          </p>
        </div>
        <div className="relative">
          <div className="p-6 space-y-8">
            {/* Distribution by Barangay - Bar Chart */}
            <div>
              <h3 className="text-[#1f2937] mb-4" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                Beneficiaries by Barangay
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={barangayData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fill: '#6b7280', fontSize: 12, fontFamily: 'Poppins' }}
                    angle={-15}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis tick={{ fill: '#6b7280', fontSize: 12, fontFamily: 'Poppins' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontFamily: 'Poppins'
                    }}
                    formatter={(value: number, name: string) => {
                      if (name === 'amount') return [`₱ ${value.toLocaleString()}`, 'Total Amount'];
                      return [value, 'Beneficiaries'];
                    }}
                  />
                  <Legend 
                    wrapperStyle={{ fontFamily: 'Poppins', fontSize: '14px' }}
                    formatter={(value) => value === 'beneficiaries' ? 'Beneficiaries' : 'Total Amount (₱)'}
                  />
                  <Bar dataKey="beneficiaries" fill="#1e3c72" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="amount" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Distribution by Program - Pie Chart */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-[#1f2937] mb-4" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                  Distribution by Program
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={programData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {programData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        fontFamily: 'Poppins'
                      }}
                      formatter={(value: number) => [value, 'Beneficiaries']}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Program Stats Table */}
              <div>
                <h3 className="text-[#1f2937] mb-4" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                  Program Summary
                </h3>
                <div className="space-y-3">
                  {programData.map((program, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: program.color }}
                        />
                        <span className="text-sm text-[#1f2937]" style={{ fontFamily: 'Poppins' }}>
                          {program.name}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-[#1f2937]" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                          {program.value} beneficiaries
                        </p>
                        <p className="text-xs text-[#6b7280]" style={{ fontFamily: 'Poppins' }}>
                          ₱ {program.amount.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}