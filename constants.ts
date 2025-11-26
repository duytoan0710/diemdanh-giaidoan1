import type { Student, LeaveRequest, Teacher, AttendanceHistory, AiAttendanceData } from './types';
import { AttendanceStatusEnum } from './types';

export const TEACHER_INFO: Teacher = {
  name: 'Liễu Như Yên',
  className: 'Lớp 1A1',
};

export const MOCK_STUDENTS: Student[] = [
  { id: 1, name: 'Huỳnh Phương Phương', avatarUrl: 'https://picsum.photos/seed/1/40/40', status: AttendanceStatusEnum.Present },
  { id: 2, name: 'Đặng Thị Nga', avatarUrl: 'https://picsum.photos/seed/2/40/40', status: AttendanceStatusEnum.Present },
  { id: 3, name: 'Bùi Thúy Bình', avatarUrl: 'https://picsum.photos/seed/3/40/40', status: AttendanceStatusEnum.Present },
  { id: 4, name: 'Phạm Ngọc Dung', avatarUrl: 'https://picsum.photos/seed/4/40/40', status: AttendanceStatusEnum.Present },
  { id: 5, name: 'Ngô Phương Thảo', avatarUrl: 'https://picsum.photos/seed/5/40/40', status: AttendanceStatusEnum.Present },
  { id: 6, name: 'Đỗ Đức An', avatarUrl: 'https://picsum.photos/seed/6/40/40', status: AttendanceStatusEnum.Present },
  { id: 7, name: 'Lê Minh Cường', avatarUrl: 'https://picsum.photos/seed/7/40/40', status: AttendanceStatusEnum.Present },
  { id: 8, name: 'Hoàng Quốc Bảo', avatarUrl: 'https://picsum.photos/seed/8/40/40', status: AttendanceStatusEnum.Present },
  { id: 9, name: 'Trần Thị Mỹ Duyên', avatarUrl: 'https://picsum.photos/seed/9/40/40', status: AttendanceStatusEnum.Present },
  { id: 10, name: 'Nguyễn Văn Hùng', avatarUrl: 'https://picsum.photos/seed/10/40/40', status: AttendanceStatusEnum.Present },
  { id: 11, name: 'Vũ Thị Lan', avatarUrl: 'https://picsum.photos/seed/11/40/40', status: AttendanceStatusEnum.Present },
  { id: 12, name: 'Phan Đình Tùng', avatarUrl: 'https://picsum.photos/seed/12/40/40', status: AttendanceStatusEnum.Present },
];

export const MOCK_LEAVE_REQUESTS: LeaveRequest[] = [
  {
    id: 1,
    studentId: 7,
    studentName: 'Lê Minh Cường',
    className: '1A1',
    reason: 'Bị cảm, sốt. Gia đình cho cháu ở nhà nghỉ ngơi.',
    status: 'pending',
    date: '25/11/2025',
    parentName: 'Lê Văn An',
    phone: '0905123456'
  },
  {
    id: 2,
    studentId: 8,
    studentName: 'Hoàng Quốc Bảo',
    className: '1A1',
    reason: 'Đi khám răng theo lịch hẹn của bác sĩ.',
    status: 'pending',
    date: '25/11/2025',
    parentName: 'Hoàng Thị Cúc',
    phone: '0905654321'
  },
];

export const MOCK_ATTENDANCE_HISTORY: AttendanceHistory = {
  '2025-11-24': [
    { studentId: 1, status: AttendanceStatusEnum.Present },
    { studentId: 2, status: AttendanceStatusEnum.Present },
    { studentId: 3, status: AttendanceStatusEnum.Present },
    { studentId: 4, status: AttendanceStatusEnum.Absent },
    { studentId: 5, status: AttendanceStatusEnum.Present },
    { studentId: 6, status: AttendanceStatusEnum.Present },
    { studentId: 7, status: AttendanceStatusEnum.OnLeave },
    { studentId: 8, status: AttendanceStatusEnum.Present },
    { studentId: 9, status: AttendanceStatusEnum.Present },
    { studentId: 10, status: AttendanceStatusEnum.Present },
    { studentId: 11, status: AttendanceStatusEnum.Late },
    { studentId: 12, status: AttendanceStatusEnum.Present },
  ],
  '2025-11-25': [
    { studentId: 1, status: AttendanceStatusEnum.Present },
    { studentId: 2, status: AttendanceStatusEnum.Present },
    { studentId: 3, status: AttendanceStatusEnum.Present },
    { studentId: 4, status: AttendanceStatusEnum.Present },
    { studentId: 5, status: AttendanceStatusEnum.Present },
    { studentId: 6, status: AttendanceStatusEnum.Present },
    { studentId: 7, status: AttendanceStatusEnum.Present },
    { studentId: 8, status: AttendanceStatusEnum.Present },
    { studentId: 9, status: AttendanceStatusEnum.Present },
    { studentId: 10, status: AttendanceStatusEnum.Absent },
    { studentId: 11, status: AttendanceStatusEnum.Present },
    { studentId: 12, status: AttendanceStatusEnum.Present },
  ],
};

export const MOCK_AI_ATTENDANCE_DATA: AiAttendanceData[] = [
    { studentId: 1, checkIn: '07:25', checkOut: '16:30', status: AttendanceStatusEnum.Present },
    { studentId: 2, checkIn: '07:30', checkOut: '16:32', status: AttendanceStatusEnum.Present },
    { studentId: 3, checkIn: '07:40', checkOut: '16:28', status: AttendanceStatusEnum.Late },
    { studentId: 4, checkIn: '07:28', checkOut: '16:31', status: AttendanceStatusEnum.Present },
    { studentId: 5, checkIn: null, checkOut: null, status: AttendanceStatusEnum.Absent },
    { studentId: 6, checkIn: '07:22', checkOut: '16:35', status: AttendanceStatusEnum.Present },
    { studentId: 7, checkIn: null, checkOut: null, status: AttendanceStatusEnum.Absent },
    { studentId: 8, checkIn: '07:29', checkOut: '16:30', status: AttendanceStatusEnum.Present },
    { studentId: 9, checkIn: '07:31', checkOut: '16:33', status: AttendanceStatusEnum.Late },
    { studentId: 10, checkIn: '07:25', checkOut: '16:29', status: AttendanceStatusEnum.Present },
    { studentId: 11, checkIn: '07:26', checkOut: '16:34', status: AttendanceStatusEnum.Present },
    { studentId: 12, checkIn: '07:28', checkOut: '16:30', status: AttendanceStatusEnum.Present },
];