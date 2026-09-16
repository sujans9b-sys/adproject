import api from './api';

export const attendanceService = {
  markBulkAttendance: async (records) => {
    const response = await api.post('/attendance', records);
    return response.data;
  },

  overrideAttendance: async (attendanceId, overrideData) => {
    const response = await api.put(`/attendance/${attendanceId}/override`, overrideData);
    return response.data;
  },

  getAllAttendanceLogs: async () => {
    const response = await api.get('/attendance/all');
    return response.data;
  },

  getAuditShortageReport: async () => {
    const response = await api.get('/attendance/audit-shortage');
    return response.data;
  },

  getStudentAttendanceHistory: async (studentId) => {
    const response = await api.get(`/attendance/student/${studentId}`);
    return response.data;
  },

  getClassAttendanceByDate: async (classSection, date) => {
    const response = await api.get(`/attendance/class/${classSection}/date/${date}`);
    return response.data;
  },

  getBelow75Report: async () => {
    const response = await api.get('/attendance/below75');
    return response.data;
  },
};

export default attendanceService;
