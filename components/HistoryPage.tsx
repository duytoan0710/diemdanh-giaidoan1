
import React, { useState, useMemo } from 'react';
import type { Student, AttendanceHistory, AttendanceStatus } from '../types';
import { AttendanceStatusEnum } from '../types';

const BackArrowIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
);

const AttendanceStatusBadge: React.FC<{ status: AttendanceStatus }> = ({ status }) => {
    const statusClasses: Record<AttendanceStatus, string> = {
        [AttendanceStatusEnum.Present]: 'bg-green-100 text-green-800',
        [AttendanceStatusEnum.Absent]: 'bg-red-100 text-red-800',
        [AttendanceStatusEnum.Late]: 'bg-yellow-100 text-yellow-800',
        [AttendanceStatusEnum.OnLeave]: 'bg-blue-100 text-blue-800',
    };
    return (
        <span className={`px-3 py-1 text-sm font-semibold rounded-full ${statusClasses[status]}`}>
            {status}
        </span>
    );
};

const StatCard: React.FC<{ label: string; value: number; color: string }> = ({ label, value, color }) => (
  <div className={`p-4 rounded-lg shadow-sm text-center ${color}`}>
    <p className="text-sm font-medium opacity-80">{label}</p>
    <p className="text-3xl font-bold">{value}</p>
  </div>
);

const formatDateKey = (date: Date): string => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

interface HistoryPageProps {
  onBack: () => void;
  students: Student[];
  history: AttendanceHistory;
}

const HistoryPage: React.FC<HistoryPageProps> = ({ onBack, students, history }) => {
  const [viewDate, setViewDate] = useState(new Date());
  
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dateValue = e.target.value;
    if(dateValue) {
      setViewDate(new Date(dateValue + 'T00:00:00'));
    }
  };

  const dateKey = formatDateKey(viewDate);
  const historyForDate = history[dateKey];

  const displayData = useMemo(() => {
    if (!historyForDate) return null;

    return students.map(student => {
      const record = historyForDate.find(r => r.studentId === student.id);
      return {
        ...student,
        status: record ? record.status : AttendanceStatusEnum.Absent,
      };
    });
  }, [historyForDate, students]);
  
  const stats = useMemo(() => {
    if (!displayData) return { total: students.length, present: 0, absent: 0, late: 0, onLeave: 0 };
    
    const present = displayData.filter(s => s.status === AttendanceStatusEnum.Present).length;
    const absent = displayData.filter(s => s.status === AttendanceStatusEnum.Absent).length;
    const late = displayData.filter(s => s.status === AttendanceStatusEnum.Late).length;
    const onLeave = displayData.filter(s => s.status === AttendanceStatusEnum.OnLeave).length;
    
    return { total: displayData.length, present, absent, late, onLeave };
  }, [displayData, students.length]);

  return (
    <div className="flex flex-col h-screen bg-slate-50">
       <header className="bg-white shadow-sm p-4 sticky top-0 z-10">
        <div className="flex justify-between items-center max-w-6xl mx-auto">
          <button onClick={onBack} className="flex items-center text-slate-600 hover:text-slate-900 font-semibold">
            <BackArrowIcon />
            <span className="ml-1">Quay lại</span>
          </button>
          <div className="text-center">
            <h1 className="text-xl font-bold text-slate-800">Lịch sử điểm danh</h1>
          </div>
          <div className="w-24"></div>
        </div>
      </header>
      <main className="flex-grow overflow-y-auto p-4 sm:p-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-6 bg-white p-4 rounded-lg shadow-sm flex items-center justify-center space-x-3">
            <label htmlFor="history-date" className="font-semibold text-slate-700">Xem lịch sử ngày:</label>
            <input 
              type="date" 
              id="history-date"
              value={formatDateKey(viewDate)} 
              onChange={handleDateChange}
              className="border border-slate-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {displayData ? (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-6">
                <StatCard label="Sĩ số" value={stats.total} color="bg-slate-100 text-slate-800" />
                <StatCard label="Có mặt" value={stats.present} color="bg-green-100 text-green-800" />
                <StatCard label="Vắng" value={stats.absent} color="bg-red-100 text-red-800" />
                <StatCard label="Trễ" value={stats.late} color="bg-yellow-100 text-yellow-800" />
                <StatCard label="Có phép" value={stats.onLeave} color="bg-blue-100 text-blue-800" />
              </div>

              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="divide-y divide-slate-100">
                  {displayData.map((student, index) => (
                    <div key={student.id} className="flex items-center justify-between p-3 hover:bg-slate-50">
                      <div className="flex items-center">
                        <span className="text-sm font-medium text-slate-500 w-8">{index + 1}</span>
                        <img src={student.avatarUrl} alt={student.name} className="w-10 h-10 rounded-full mr-4" />
                        <span className="font-semibold text-slate-800">{student.name}</span>
                      </div>
                      <AttendanceStatusBadge status={student.status} />
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="text-center p-8 bg-white rounded-lg shadow-md max-w-md mx-auto">
              <h2 className="text-xl font-bold text-slate-700">Không có dữ liệu</h2>
              <p className="text-slate-500">Chưa có dữ liệu điểm danh cho ngày được chọn.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default HistoryPage;
