
import React from 'react';
import type { LeaveRequest } from '../types';

interface LeaveRequestModalProps {
  request: LeaveRequest;
  onClose: () => void;
  onApprove: () => void;
  onReject: () => void;
}

const LeaveRequestModal: React.FC<LeaveRequestModalProps> = ({ request, onClose, onApprove, onReject }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg transform transition-all duration-300 ease-out scale-95 animate-scale-in">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold text-slate-800">ĐƠN XIN NGHỈ HỌC</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6 space-y-4 text-slate-700 leading-relaxed">
            <p><strong>Kính gửi:</strong> Giáo viên chủ nhiệm Lớp {request.className}</p>
            <p><strong>Tôi tên là:</strong> {request.parentName}</p>
            <p><strong>Là phụ huynh của em:</strong> {request.studentName} (Lớp {request.className})</p>
            <p><strong>Số điện thoại liên hệ:</strong> {request.phone}</p>
            <p>Tôi viết đơn này xin phép cho con tôi được nghỉ học ngày {request.date}.</p>
            <div>
                <p><strong>Lý do:</strong></p>
                <p className="pl-4 border-l-2 border-slate-200 italic">{request.reason}</p>
            </div>
            <div className="text-right mt-6">
                <p>Gia đình xin chân thành cảm ơn.</p>
                <p className="font-semibold mt-2">{request.parentName}</p>
            </div>
        </div>
        <div className="flex justify-end p-4 bg-slate-50 border-t rounded-b-lg space-x-3">
          <button
            onClick={onReject}
            className="px-6 py-2 bg-slate-600 text-white font-semibold rounded-lg hover:bg-slate-700 transition-colors"
          >
            Từ chối
          </button>
          <button
            onClick={onApprove}
            className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
          >
            Duyệt đơn
          </button>
        </div>
      </div>
      <style>{`
        @keyframes scale-in {
            from { transform: scale(0.95); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
        .animate-scale-in {
            animation: scale-in 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default LeaveRequestModal;
