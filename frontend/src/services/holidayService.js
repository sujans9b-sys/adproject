import api from './api';

export const holidayService = {
  getHolidays: async () => {
    const response = await api.get('/calendar/holidays');
    return response.data;
  },

  addHoliday: async (holidayData) => {
    const response = await api.post('/calendar/holidays', holidayData);
    return response.data;
  },

  getWorkingDays: async (startDate, endDate) => {
    const response = await api.get(`/calendar/working-days?startDate=${startDate}&endDate=${endDate}`);
    return response.data;
  },
};

export default holidayService;
