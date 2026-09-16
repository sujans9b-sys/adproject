import api from './api';

export const leaveService = {
  applyLeave: async (leaveData) => {
    const response = await api.post('/leave', leaveData);
    return response.data;
  },

  getPendingLeaves: async () => {
    const response = await api.get('/leave/pending');
    return response.data;
  },

  getAllLeaves: async () => {
    try {
      const response = await api.get('/leave/all');
      return response.data;
    } catch (e) {
      return [];
    }
  },

  approveLeave: async (leaveId, substituteTeacherId = null) => {
    const url = substituteTeacherId 
      ? `/leave/${leaveId}/approve?substituteTeacherId=${substituteTeacherId}`
      : `/leave/${leaveId}/approve`;
    const response = await api.put(url);
    return response.data;
  },

  rejectLeave: async (leaveId) => {
    const response = await api.put(`/leave/${leaveId}/reject`);
    return response.data;
  },

  suggestSubstitutes: async (leaveId) => {
    const response = await api.get(`/leave/${leaveId}/suggest-substitutes`);
    return response.data;
  },
};

export default leaveService;
