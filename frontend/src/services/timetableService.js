import api from './api';

export const timetableService = {
  getTimetableByClass: async (classSection) => {
    const response = await api.get(`/timetable/class/${classSection}`);
    return response.data;
  },

  getTimetableByTeacher: async (teacherId) => {
    const response = await api.get(`/timetable/teacher/${teacherId}`);
    return response.data;
  },

  createSlot: async (slotData) => {
    const response = await api.post('/timetable/slot', slotData);
    return response.data;
  },

  generateAutomatedSchedule: async () => {
    const response = await api.post('/timetable/generate');
    return response.data;
  },

  checkClashes: async () => {
    const response = await api.get('/timetable/clashes');
    return response.data;
  },
};

export default timetableService;
