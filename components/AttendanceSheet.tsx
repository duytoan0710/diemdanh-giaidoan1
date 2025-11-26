
import React, { useMemo } from 'react';
import type { Student, AttendanceStatus, Teacher } from '../types';
import { AttendanceStatusEnum } from '../types';

interface AttendanceSheetProps {
  students: Student[];
  teacher: Teacher;
  onUpdateStudentStatus: (studentId: number, status: AttendanceStatus) => void;
  onBack: () => void;
  onFinish: () => void;
  selectedDate: Date;
  isAttendanceTaken: boolean;
}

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

const AttendanceSheet: React.FC<AttendanceSheetProps> = ({ students, teacher, onUpdateStudentStatus, onBack, onFinish, selectedDate, isAttendanceTaken }) => {
  const stats = useMemo(() => {
    const total = students.length;
    const present = students.filter(s => s.status === AttendanceStatusEnum.Present).length;
    const absent = students.filter(s => s.status === AttendanceStatusEnum.Absent).length;
    const late = students.filter(s => s.status === AttendanceStatusEnum.Late).length;
    const onLeave = students.filter(s => s.status === AttendanceStatusEnum.OnLeave).length;
    return { total, present, absent, late, onLeave };
  }, [students]);

  const formattedDate = selectedDate.toLocaleDateString('vi-VN', {
      weekday: 'long',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
  });

  return (
    <div className="flex flex-col h-screen">
      <header className="bg-white shadow-sm p-4 sticky top-0 z-10">
        <div className="flex justify-between items-center max-w-6xl mx-auto">
          <button onClick={onBack} className="flex items-center text-slate-600 hover:text-slate-900 font-semibold w-24">
            <BackArrowIcon />
            <span className="ml-1">Quay lại</span>
          </button>
          <div className="text-center">
            <h1 className="text-xl font-bold text-slate-800">Điểm danh {teacher.className}</h1>
            <p className="text-sm text-slate-500">{formattedDate}</p>
          </div>
          <div className="w-24"></div>
        </div>
      </header>

      <main className="flex-grow bg-slate-50 overflow-y-auto p-4 sm:p-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-6">
            <StatCard label="Sĩ số" value={stats.total} color="bg-slate-100 text-slate-800" />
            <StatCard label="Có mặt" value={stats.present} color="bg-green-100 text-green-800" />
            <StatCard label="Vắng" value={stats.absent} color="bg-red-100 text-red-800" />
            <StatCard label="Trễ" value={stats.late} color="bg-yellow-100 text-yellow-800" />
            <StatCard label="Có phép" value={stats.onLeave} color="bg-blue-100 text-blue-800" />
          </div>

          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100">
              {students.map((student, index) => (
                <div key={student.id} className="flex items-center justify-between p-3 hover:bg-slate-50">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-slate-500 w-8">{index + 1}</span>
                    <img src={student.avatarUrl} alt={student.name} className="w-10 h-10 rounded-full mr-4" />
                    <span className="font-semibold text-slate-800">{student.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {isAttendanceTaken ? (
                        <AttendanceStatusBadge status={student.status} />
                    ) : (
                        <>
                           <StatusButton 
                                label={AttendanceStatusEnum.Present} 
                                isActive={student.status === AttendanceStatusEnum.Present}
                                onClick={() => onUpdateStudentStatus(student.id, AttendanceStatusEnum.Present)}
                                color="green"
                           />
                            <StatusButton 
                                label={AttendanceStatusEnum.Absent} 
                                isActive={student.status === AttendanceStatusEnum.Absent}
                                onClick={() => onUpdateStudentStatus(student.id, AttendanceStatusEnum.Absent)}
                                color="red"
                           />
                             <StatusButton 
                                label={AttendanceStatusEnum.Late} 
                                isActive={student.status === AttendanceStatusEnum.Late}
                                onClick={() => onUpdateStudentStatus(student.id, AttendanceStatusEnum.Late)}
                                color="yellow"
                           />
                             <StatusButton 
                                label={AttendanceStatusEnum.OnLeave} 
                                isActive={student.status === AttendanceStatusEnum.OnLeave}
                                onClick={() => onUpdateStudentStatus(student.id, AttendanceStatusEnum.OnLeave)}
                                color="blue"
                           />
                        </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      
      {!isAttendanceTaken && (
        <footer className="bg-white/80 backdrop-blur-sm p-4 border-t border-slate-200 sticky bottom-0">
          <div className="max-w-6xl mx-auto">
            <button
              onClick={onFinish}
              className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg shadow hover:bg-indigo-700 transition-colors"
            >
              Hoàn tất
            </button>
          </div>
        </footer>
      )}
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: number; color: string }> = ({ label, value, color }) => (
  <div className={`p-4 rounded-lg shadow-sm text-center ${color}`}>
    <p className="text-sm font-medium opacity-80">{label}</p>
    <p className="text-3xl font-bold">{value}</p>
  </div>
);

interface StatusButtonProps {
    label: AttendanceStatus;
    isActive: boolean;
    onClick: () => void;
    color: 'green' | 'red' | 'yellow' | 'blue';
}

const StatusButton: React.FC<StatusButtonProps> = ({label, isActive, onClick, color}) => {
    const colorClasses = {
        green: { active: 'bg-green-600 text-white', inactive: 'bg-white text-green-600 border-green-300' },
        red: { active: 'bg-red-500 text-white', inactive: 'bg-white text-red-500 border-red-300' },
        yellow: { active: 'bg-yellow-500 text-white', inactive: 'bg-white text-yellow-600 border-yellow-400' },
        blue: { active: 'bg-blue-500 text-white', inactive: 'bg-white text-blue-500 border-blue-300' },
    }
    
    const classes = isActive ? colorClasses[color].active : colorClasses[color].inactive;

    return (
        <button
            onClick={onClick}
            className={`px-3 py-1 text-sm font-semibold rounded-md border transition-colors duration-150 ${classes}`}
        >
            {label}
        </button>
    );
};

export default AttendanceSheet;
