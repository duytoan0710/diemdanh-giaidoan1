import React, { useState, useMemo } from 'react';
import Dashboard from './components/Dashboard';
import AttendanceSheet from './components/AttendanceSheet';
import HistoryPage from './components/HistoryPage';
import AiCameraResultPage from './components/AiCameraResultPage';
import MonthlyReportPage from './components/MonthlyReportPage';
import { MOCK_STUDENTS, MOCK_LEAVE_REQUESTS, TEACHER_INFO, MOCK_ATTENDANCE_HISTORY, MOCK_AI_ATTENDANCE_DATA } from './constants';
import type { Student, LeaveRequest, AttendanceStatus, View, AttendanceHistory, AttendanceRecord, AiAttendanceData } from './types';
import { AttendanceStatusEnum } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(MOCK_LEAVE_REQUESTS);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isAttendanceTaken, setIsAttendanceTaken] = useState<boolean>(false);
  const [attendanceHistory, setAttendanceHistory] = useState<AttendanceHistory>(MOCK_ATTENDANCE_HISTORY);

  const pendingLeaveRequestsCount = useMemo(() => {
    return leaveRequests.filter(req => req.status === 'pending').length;
  }, [leaveRequests]);
  
  const handleUpdateStudentStatus = (studentId: number, status: AttendanceStatus) => {
    setStudents(prevStudents =>
      prevStudents.map(student =>
        student.id === studentId ? { ...student, status } : student
      )
    );
  };

  const handleLeaveRequestAction = (requestId: number, action: 'approve' | 'reject') => {
    const newStatus = action === 'approve' ? 'approved' : 'rejected';
    const request = leaveRequests.find(r => r.id === requestId);

    setLeaveRequests(prevRequests =>
      prevRequests.map(req =>
        req.id === requestId ? { ...req, status: newStatus } : req
      )
    );

    if (action === 'approve' && request) {
      handleUpdateStudentStatus(request.studentId, AttendanceStatusEnum.OnLeave);
    }
  };
  
  const formatDateKey = (date: Date): string => {
      const d = new Date(date);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
  };

  const saveAttendanceToHistory = (records: AttendanceRecord[]) => {
      setIsAttendanceTaken(true);
      const dateKey = formatDateKey(selectedDate);
      setAttendanceHistory(prevHistory => ({
          ...prevHistory,
          [dateKey]: records
      }));
      setCurrentView('dashboard');
  }
  
  const handleFinishAttendance = () => {
    const newHistoryRecord: AttendanceRecord[] = students.map(s => ({ 
      studentId: s.id, 
      status: s.status 
    }));
    saveAttendanceToHistory(newHistoryRecord);
  };
  
  const handleConfirmAiAttendance = (aiResults: AiAttendanceData[]) => {
      const newHistoryRecord: AttendanceRecord[] = aiResults.map(res => ({
          studentId: res.studentId,
          status: res.status,
      }));
      setStudents(prevStudents => 
        prevStudents.map(student => {
            const aiRecord = aiResults.find(res => res.studentId === student.id);
            return aiRecord ? { ...student, status: aiRecord.status } : student;
        })
      );
      saveAttendanceToHistory(newHistoryRecord);
  };

  const handleNavigateToAttendance = () => {
    setCurrentView('attendance');
  };

  const handleNavigateToHistory = () => {
    setCurrentView('history');
  };
  
  const handleNavigateToAiResult = () => {
    setCurrentView('aiResult');
  };

  const handleNavigateToMonthlyReport = () => {
    setCurrentView('monthlyReport');
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {currentView === 'dashboard' && (
        <Dashboard
          teacher={TEACHER_INFO}
          onNavigateToAttendance={handleNavigateToAttendance}
          onNavigateToHistory={handleNavigateToHistory}
          onNavigateToAiResult={handleNavigateToAiResult}
          onNavigateToMonthlyReport={handleNavigateToMonthlyReport}
          leaveRequests={leaveRequests}
          onLeaveRequestAction={handleLeaveRequestAction}
          pendingLeaveRequestsCount={pendingLeaveRequestsCount}
          isAttendanceTaken={isAttendanceTaken}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
        />
      )}
      {currentView === 'attendance' && (
        <AttendanceSheet
          students={students}
          teacher={TEACHER_INFO}
          onUpdateStudentStatus={handleUpdateStudentStatus}
          onBack={() => setCurrentView('dashboard')}
          onFinish={handleFinishAttendance}
          selectedDate={selectedDate}
          isAttendanceTaken={isAttendanceTaken}
        />
      )}
      {currentView === 'history' && (
        <HistoryPage 
          onBack={() => setCurrentView('dashboard')}
          students={students}
          history={attendanceHistory}
        />
      )}
       {currentView === 'aiResult' && (
        <AiCameraResultPage
          students={MOCK_STUDENTS}
          aiData={MOCK_AI_ATTENDANCE_DATA}
          onBack={() => setCurrentView('dashboard')}
          onConfirm={handleConfirmAiAttendance}
        />
      )}
      {currentView === 'monthlyReport' && (
        <MonthlyReportPage
          students={MOCK_STUDENTS}
          history={attendanceHistory}
          onBack={() => setCurrentView('dashboard')}
          teacher={TEACHER_INFO}
        />
      )}
    </div>
  );
};

export default App;