import { motion } from 'motion/react';
import { useState } from 'react';
import { FileText } from 'lucide-react';

interface BarangayList {
  id: string;
  barangay: string;
  totalApplicants: number;
  dateSubmitted: string;
  status: 'Pending Import' | 'Imported';
}

interface ReceivedListsProps {
  onImportList: (listId: string, barangay: string, totalApplicants: number, dateSubmitted: string) => void;
}

export function ReceivedLists({ onImportList }: ReceivedListsProps) {
  const [lists, setLists] = useState<BarangayList[]>([
    {
      id: 'BRG-2024-001',
      barangay: 'Barangay San Antonio',
      totalApplicants: 45,
      dateSubmitted: 'Jan 15, 2024',
      status: 'Pending Import',
    },
    {
      id: 'BRG-2024-002',
      barangay: 'Barangay Del Pilar',
      totalApplicants: 38,
      dateSubmitted: 'Jan 14, 2024',
      status: 'Pending Import',
    },
    {
      id: 'BRG-2024-003',
      barangay: 'Barangay Poblacion',
      totalApplicants: 52,
      dateSubmitted: 'Jan 13, 2024',
      status: 'Pending Import',
    },
    {
      id: 'BRG-2024-004',
      barangay: 'Barangay Malaking Pulo',
      totalApplicants: 41,
      dateSubmitted: 'Jan 12, 2024',
      status: 'Pending Import',
    },
    {
      id: 'BRG-2024-005',
      barangay: 'Barangay San Gabriel',
      totalApplicants: 33,
      dateSubmitted: 'Jan 11, 2024',
      status: 'Pending Import',
    },
    {
      id: 'BRG-2024-006',
      barangay: 'Barangay Santo Niño',
      totalApplicants: 29,
      dateSubmitted: 'Jan 10, 2024',
      status: 'Pending Import',
    },
    {
      id: 'BRG-2024-007',
      barangay: 'Barangay San Roque',
      totalApplicants: 47,
      dateSubmitted: 'Jan 9, 2024',
      status: 'Pending Import',
    },
  ]);

  const handleImport = (id: string) => {
    setLists(lists.map(list => 
      list.id === id ? { ...list, status: 'Imported' as const } : list
    ));
    const listToImport = lists.find(list => list.id === id);
    if (listToImport) {
      onImportList(listToImport.id, listToImport.barangay, listToImport.totalApplicants, listToImport.dateSubmitted);
    }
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
              Received Barangay List
            </h1>
            <p 
              className="text-[#4b5563]"
              style={{ 
                fontFamily: 'Poppins',
                fontSize: '16px',
                lineHeight: '24px'
              }}
            >
              Lists certified by barangay officials (click Import to bring them to MSWDO).
            </p>
          </div>

          {/* Table */}
          <div className="border border-black/50 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-[#f3f4f6]">
                <tr>
                  <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    List ID
                  </th>
                  <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Barangay
                  </th>
                  <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Total Applicants
                  </th>
                  <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Date Submitted
                  </th>
                  <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Status
                  </th>
                  <th className="text-left px-4 py-3 text-[#1f2937] text-sm" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {lists.map((list, index) => (
                  <motion.tr
                    key={list.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-t border-[#e5e7eb] hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                      {list.id}
                    </td>
                    <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                      {list.barangay}
                    </td>
                    <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                      {list.totalApplicants}
                    </td>
                    <td className="px-4 py-3 text-[#374151] text-sm" style={{ fontFamily: 'Poppins' }}>
                      {list.dateSubmitted}
                    </td>
                    <td className="px-4 py-3">
                      <span 
                        className={`px-3 py-1 rounded-full text-xs ${
                          list.status === 'Imported' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                        style={{ fontFamily: 'Poppins', fontWeight: 500 }}
                      >
                        {list.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="bg-[#d9d9d9] text-black px-4 py-2 rounded-lg text-xs"
                          style={{ fontFamily: 'Poppins', fontWeight: 700 }}
                        >
                          Open
                        </motion.button>
                        {list.status === 'Pending Import' && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleImport(list.id)}
                            className="bg-[#1e3c72] text-white px-4 py-2 rounded-lg text-xs"
                            style={{ fontFamily: 'Poppins', fontWeight: 700 }}
                          >
                            Import
                          </motion.button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}