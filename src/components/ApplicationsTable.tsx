import { motion } from 'motion/react';

interface Application {
  id: string;
  residentName: string;
  assistanceType: string;
  dateApplied: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

interface ApplicationsTableProps {
  applications: Application[];
  onRowClick: (application: Application) => void;
}

export function ApplicationsTable({ applications, onRowClick }: ApplicationsTableProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-[#ffedd5] text-[#9a3412]';
      case 'Approved':
        return 'bg-[#dcfce7] text-[#166534]';
      case 'Rejected':
        return 'bg-[#fee2e2] text-[#991b1b]';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-[#e5e7eb] shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-[#e5e7eb]">
        <h2 className="text-[#1f2937]">Recent Applications</h2>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#f9fafb]">
            <tr>
              <th className="text-left px-6 py-3 text-xs text-[#6b7280]">Application ID</th>
              <th className="text-left px-6 py-3 text-xs text-[#6b7280]">Resident Name</th>
              <th className="text-left px-6 py-3 text-xs text-[#6b7280]">Assistance Type</th>
              <th className="text-left px-6 py-3 text-xs text-[#6b7280]">Date Applied</th>
              <th className="text-left px-6 py-3 text-xs text-[#6b7280]">Status</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app, index) => (
              <motion.tr
                key={app.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                onClick={() => onRowClick(app)}
                className="border-t border-[#e5e7eb] hover:bg-[#f9fafb] cursor-pointer transition-colors"
              >
                <td className="px-6 py-4 text-sm text-[#111827]">{app.id}</td>
                <td className="px-6 py-4 text-sm text-[#111827]">{app.residentName}</td>
                <td className="px-6 py-4 text-sm text-[#111827]">{app.assistanceType}</td>
                <td className="px-6 py-4 text-sm text-[#6b7280]">{app.dateApplied}</td>
                <td className="px-6 py-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs ${getStatusColor(app.status)}`}>
                    {app.status}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-[#e5e7eb] text-center">
        <button className="text-sm text-[#1e40af] hover:underline">
          View All Applications →
        </button>
      </div>
    </div>
  );
}
