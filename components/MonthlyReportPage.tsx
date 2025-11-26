import React, { useState, useMemo } from 'react';
import type { Student, AttendanceHistory, Teacher } from '../types';
import { AttendanceStatusEnum } from '../types';

const BackArrowIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
);

interface MonthlyReportPageProps {
  students: Student[];
  history: AttendanceHistory;
  onBack: () => void;
  teacher: Teacher;
}

const MonthlyReportPage: React.FC<MonthlyReportPageProps> = ({ students, history, onBack, teacher }) => {
  const [selectedMonth, setSelectedMonth] = useState('2025-11');

  const handleMonthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedMonth(e.target.value);
  };
  
  const reportData = useMemo(() => {
    const schoolDaysInMonth = Object.keys(history).filter(dateKey => dateKey.startsWith(selectedMonth));
    const totalSchoolDays = schoolDaysInMonth.length;
    
    if (totalSchoolDays === 0) return [];

    return students.map(student => {
      let present = 0;
      let late = 0;
      let absent = 0;
      let onLeave = 0;

      schoolDaysInMonth.forEach(day => {
        const dayRecord = history[day];
        const studentRecord = dayRecord?.find(rec => rec.studentId === student.id);
        
        if (studentRecord) {
          switch (studentRecord.status) {
            case AttendanceStatusEnum.Present:
              present++;
              break;
            case AttendanceStatusEnum.Late:
              late++;
              break;
            case AttendanceStatusEnum.Absent:
              absent++;
              break;
            case AttendanceStatusEnum.OnLeave:
              onLeave++;
              break;
          }
        } else {
            // Assuming if a student is not in the record for a school day, they are absent.
            absent++;
        }
      });

      return {
        id: student.id,
        name: student.name,
        avatarUrl: student.avatarUrl,
        totalSchoolDays,
        present,
        late,
        absent,
        onLeave,
      };
    });
  }, [selectedMonth, students, history]);

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      <header className="bg-white shadow-sm p-4 sticky top-0 z-10">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <button onClick={onBack} className="flex items-center text-slate-600 hover:text-slate-900 font-semibold">
            <BackArrowIcon />
            <span className="ml-1">Quay lại</span>
          </button>
          <div className="text-center">
            <h1 className="text-xl font-bold text-slate-800">Báo cáo điểm danh tháng - {teacher.className}</h1>
          </div>
          <div className="w-24"></div>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-4 sm:p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 bg-white p-4 rounded-lg shadow-sm flex items-center justify-center space-x-3">
            <label htmlFor="month-picker" className="font-semibold text-slate-700">Chọn tháng:</label>
            <input 
              type="month" 
              id="month-picker"
              value={selectedMonth} 
              onChange={handleMonthChange}
              className="border border-slate-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              {reportData.length > 0 ? (
                <table className="w-full text-sm text-left text-slate-600">
                  <thead className="text-xs text-slate-700 uppercase bg-slate-100">
                    <tr>
                      <th scope="col" className="px-6 py-3">STT</th>
                      <th scope="col" className="px-6 py-3">Họ tên học sinh</th>
                      <th scope="col" className="px-6 py-3 text-center">Tổng số ngày học</th>
                      <th scope="col" className="px-6 py-3 text-center">Có mặt</th>
                      <th scope="col" className="px-6 py-3 text-center">Trễ giờ</th>
                      <th scope="col" className="px-6 py-3 text-center">Vắng không phép</th>
                      <th scope="col" className="px-6 py-3 text-center">Vắng có phép</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportData.map((data, index) => (
                      <tr key={data.id} className="bg-white border-b hover:bg-slate-50">
                        <td className="px-6 py-4 font-medium text-slate-500">{index + 1}</td>
                        <td className="px-6 py-4 font-semibold text-slate-900 whitespace-nowrap">
                          <div className="flex items-center">
                              <img src={data.avatarUrl} alt={data.name} className="w-10 h-10 rounded-full mr-3" />
                              {data.name}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center font-medium">{data.totalSchoolDays}</td>
                        <td className="px-6 py-4 text-center text-green-600 font-semibold">{data.present}</td>
                        <td className="px-6 py-4 text-center text-yellow-600 font-semibold">{data.late}</td>
                        <td className="px-6 py-4 text-center text-red-600 font-semibold">{data.absent}</td>
                        <td className="px-6 py-4 text-center text-blue-600 font-semibold">{data.onLeave}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="text-center p-8">
                  <h2 className="text-xl font-bold text-slate-700">Không có dữ liệu</h2>
                  <p className="text-slate-500">Chưa có dữ liệu điểm danh cho tháng được chọn.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MonthlyReportPage;
