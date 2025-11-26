import React, { useState } from 'react';
import type { Teacher, LeaveRequest } from '../types';
import LeaveRequestModal from './LeaveRequestModal';

interface DashboardProps {
  teacher: Teacher;
  onNavigateToAttendance: () => void;
  onNavigateToHistory: () => void;
  onNavigateToAiResult: () => void;
  onNavigateToMonthlyReport: () => void;
  leaveRequests: LeaveRequest[];
  onLeaveRequestAction: (requestId: number, action: 'approve' | 'reject') => void;
  pendingLeaveRequestsCount: number;
  isAttendanceTaken: boolean;
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
}

const CalendarIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm10 5H4v8h12V7z" clipRule="evenodd" />
    </svg>
);

const formatDateForDisplay = (date: Date) => {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}. ${month}. ${year}`;
};

const formatDateForInput = (date: Date) => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = (`0` + (d.getMonth() + 1)).slice(-2);
  const day = (`0` + d.getDate()).slice(-2);
  return `${year}-${month}-${day}`;
};

const Dashboard: React.FC<DashboardProps> = ({
  teacher,
  onNavigateToAttendance,
  onNavigateToHistory,
  onNavigateToAiResult,
  onNavigateToMonthlyReport,
  leaveRequests,
  onLeaveRequestAction,
  pendingLeaveRequestsCount,
  isAttendanceTaken,
  selectedDate,
  setSelectedDate
}) => {
  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(null);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(new Date(e.target.value + 'T00:00:00'));
  };
  
  return (
    <>
      <header className="bg-gradient-to-r from-indigo-600 to-blue-500 shadow-lg">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">ĐIỂM DANH THÔNG MINH</h1>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <select className="appearance-none bg-white/20 text-white font-semibold py-2 pl-4 pr-8 rounded-lg hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 cursor-pointer">
                <option className="text-black">Năm học: 2025-2026</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="bg-white p-6 rounded-xl shadow-md mb-6 border border-slate-200 border-b-4 border-b-slate-300">
          <h2 className="text-2xl font-bold text-slate-900">Xin chào giáo viên: {teacher.name}</h2>
          <p className="text-slate-600">Chủ nhiệm lớp: {teacher.className}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="relative">
                <input 
                    type="date"
                    value={formatDateForInput(selectedDate)}
                    onChange={handleDateChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="flex items-center bg-white border border-slate-300 rounded-lg py-2 px-4 space-x-2">
                    <span className="font-medium text-slate-700">Ngày: {formatDateForDisplay(selectedDate)}</span>
                    <CalendarIcon />
                </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                <button 
                    onClick={onNavigateToMonthlyReport}
                    className="px-4 py-2 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 transition-colors text-sm"
                >
                    Báo cáo tháng
                </button>
                <button 
                    onClick={() => alert('Tính năng đang được phát triển!')}
                    className="px-4 py-2 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 transition-colors text-sm"
                >
                    Báo cáo năm
                </button>
                <button 
                    onClick={() => alert('Tính năng đang được phát triển!')}
                    className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                    Báo cáo Hiệu trưởng
                </button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 border-b-4 border-b-slate-300">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Điểm danh trong ngày</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={onNavigateToAttendance}
                  className="w-full bg-indigo-600 text-white font-semibold py-3 px-4 rounded-lg shadow hover:bg-indigo-700 transition-colors duration-200 flex flex-col justify-center items-center h-24"
                >
                  {isAttendanceTaken ? 'Xem lại điểm danh' : (
                    <>
                      <span>Bắt đầu</span>
                      <span>Điểm danh thủ công</span>
                    </>
                  )}
                </button>
                 <button
                  onClick={onNavigateToAiResult}
                  className="w-full bg-teal-600 text-white font-semibold py-3 px-4 rounded-lg shadow hover:bg-teal-700 transition-colors duration-200 flex justify-center items-center h-24"
                >
                  Xem kết quả từ Camera AI
                </button>
                 <button
                  onClick={onNavigateToHistory}
                  className="w-full bg-slate-700 text-white font-semibold py-3 px-4 rounded-lg shadow hover:bg-slate-800 transition-colors duration-200 flex justify-center items-center h-24"
                >
                  Xem lịch sử
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 border-b-4 border-b-slate-300">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-800">Đơn xin phép</h3>
              {pendingLeaveRequestsCount > 0 && (
                <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">{pendingLeaveRequestsCount} chờ duyệt</span>
              )}
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
              {leaveRequests.map(req => (
                <div key={req.id} onClick={() => setSelectedRequest(req)} className={`p-4 rounded-lg cursor-pointer transition-all duration-200 ${req.status === 'pending' ? 'bg-yellow-100 border-l-4 border-yellow-400 hover:bg-yellow-200' : 'bg-slate-50 border-l-4 border-slate-300 hover:bg-slate-100'}`}>
                  <p className="font-semibold text-slate-800">{req.studentName} ({req.className})</p>
                  <p className="text-sm text-slate-600 truncate">{req.reason}</p>
                </div>
              ))}
            </div>
             {leaveRequests.length > 0 && (
                <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 mt-4 w-full text-center">Xem tất cả đơn</button>
             )}
          </div>
        </div>
      </main>

      {selectedRequest && (
        <LeaveRequestModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
          onApprove={() => {
            onLeaveRequestAction(selectedRequest.id, 'approve');
            setSelectedRequest(null);
          }}
          onReject={() => {
            onLeaveRequestAction(selectedRequest.id, 'reject');
            setSelectedRequest(null);
          }}
        />
      )}
    </>
  );
};

export default Dashboard;