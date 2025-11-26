import React, { useState, useMemo } from 'react';
import type { Student, AiAttendanceData, AttendanceStatus } from '../types';
import { AttendanceStatusEnum } from '../types';

interface AiCameraResultPageProps {
  students: Student[];
  aiData: AiAttendanceData[];
  onBack: () => void;
  onConfirm: (results: AiAttendanceData[]) => void;
}

const BackArrowIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
);

const getStatusStyles = (status: AttendanceStatus): string => {
    switch (status) {
        case AttendanceStatusEnum.Present:
            return 'bg-green-100 text-green-800 focus:ring-green-500 border-green-200';
        case AttendanceStatusEnum.Late:
            return 'bg-yellow-100 text-yellow-800 focus:ring-yellow-500 border-yellow-200';
        case AttendanceStatusEnum.Absent:
            return 'bg-red-100 text-red-800 focus:ring-red-500 border-red-200';
        case AttendanceStatusEnum.OnLeave:
            return 'bg-blue-100 text-blue-800 focus:ring-blue-500 border-blue-200';
        default:
            return 'bg-gray-100 text-gray-800 focus:ring-gray-500 border-gray-200';
    }
};

const AiCameraResultPage: React.FC<AiCameraResultPageProps> = ({ students, aiData, onBack, onConfirm }) => {
    const [results, setResults] = useState<AiAttendanceData[]>(aiData);
    
    const handleStatusUpdate = (studentId: number, newStatus: AttendanceStatus) => {
        setResults(prevResults => prevResults.map(res => 
            res.studentId === studentId ? { ...res, status: newStatus } : res
        ));
    };
    
    const combinedData = useMemo(() => {
        return results.map(res => {
            const studentInfo = students.find(s => s.id === res.studentId);
            return {
                ...studentInfo,
                ...res,
            };
        });
    }, [results, students]);

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      <header className="bg-white shadow-sm p-4 sticky top-0 z-10">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <button onClick={onBack} className="flex items-center text-slate-600 hover:text-slate-900 font-semibold">
            <BackArrowIcon />
            <span className="ml-1">Quay lại</span>
          </button>
          <div className="text-center">
            <h1 className="text-xl font-bold text-slate-800">Kết quả điểm danh từ Camera AI</h1>
          </div>
          <div className="w-24"></div>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-4 sm:p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-slate-600">
                <thead className="text-xs text-slate-700 uppercase bg-slate-100">
                  <tr>
                    <th scope="col" className="px-6 py-3">STT</th>
                    <th scope="col" className="px-6 py-3">Họ tên học sinh</th>
                    <th scope="col" className="px-6 py-3">Giờ vào</th>
                    <th scope="col" className="px-6 py-3">Giờ ra</th>
                    <th scope="col" className="px-6 py-3">Kết luận</th>
                    <th scope="col" className="px-6 py-3 text-center">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {combinedData.map((data, index) => (
                    <tr key={data.id} className="bg-white border-b hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium text-slate-500">{index + 1}</td>
                      <td className="px-6 py-4 font-semibold text-slate-900 whitespace-nowrap">
                        <div className="flex items-center">
                            <img src={data.avatarUrl} alt={data.name} className="w-10 h-10 rounded-full mr-3" />
                            {data.name}
                        </div>
                      </td>
                      <td className="px-6 py-4">{data.checkIn || '--'}</td>
                      <td className="px-6 py-4">{data.checkOut || '--'}</td>
                      <td className="px-6 py-4">
                        <select
                            value={data.status === AttendanceStatusEnum.OnLeave ? AttendanceStatusEnum.Absent : data.status}
                            onChange={(e) => handleStatusUpdate(data.studentId, e.target.value as AttendanceStatus)}
                            className={`w-full p-2 rounded-md border text-sm font-semibold focus:outline-none focus:ring-2 cursor-pointer ${getStatusStyles(data.status)}`}
                        >
                            <option value={AttendanceStatusEnum.Present}>Có mặt</option>
                            <option value={AttendanceStatusEnum.Late}>Trễ giờ</option>
                            <option value={AttendanceStatusEnum.Absent}>Vắng</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {(data.status === AttendanceStatusEnum.Absent || data.status === AttendanceStatusEnum.OnLeave) && (
                          <div className="flex items-center justify-center">
                            <input
                                type="checkbox"
                                id={`on-leave-${data.studentId}`}
                                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                checked={data.status === AttendanceStatusEnum.OnLeave}
                                onChange={(e) => {
                                    const newStatus = e.target.checked ? AttendanceStatusEnum.OnLeave : AttendanceStatusEnum.Absent;
                                    handleStatusUpdate(data.studentId, newStatus);
                                }}
                            />
                            <label htmlFor={`on-leave-${data.studentId}`} className="ml-2 text-sm font-medium text-slate-700 cursor-pointer">
                                Có phép
                            </label>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white/80 backdrop-blur-sm p-4 border-t border-slate-200 sticky bottom-0">
        <div className="max-w-7xl mx-auto flex justify-end">
          <button
            onClick={() => onConfirm(results)}
            className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg shadow hover:bg-indigo-700 transition-colors"
          >
            Xác nhận và Lưu
          </button>
        </div>
      </footer>
    </div>
  );
};

export default AiCameraResultPage;