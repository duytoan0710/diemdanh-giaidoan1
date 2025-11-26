export enum AttendanceStatusEnum {
  Present = 'Có mặt',
  Absent = 'Vắng',
  Late = 'Trễ',
  OnLeave = 'Có phép',
}

export type AttendanceStatus = AttendanceStatusEnum;

export interface Student {
  id: number;
  name: string;
  avatarUrl: string;
  status: AttendanceStatus;
}

export interface LeaveRequest {
  id: number;
  studentId: number;
  studentName: string;
  className: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
  parentName: string;
  phone: string;
}

export interface Teacher {
  name: string;
  className: string;
}

export interface AttendanceRecord {
  studentId: number;
  status: AttendanceStatus;
}

export type AttendanceHistory = Record<string, AttendanceRecord[]>;

export interface AiAttendanceData {
    studentId: number;
    checkIn: string | null;
    checkOut: string | null;
    status: AttendanceStatus;
}

export type View = 'dashboard' | 'attendance' | 'history' | 'aiResult' | 'monthlyReport';