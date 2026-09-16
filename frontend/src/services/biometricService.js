import api from './api';

export const biometricService = {
  getAllDevices: async () => {
    const response = await api.get('/devices');
    return response.data;
  },

  registerDevice: async (deviceData) => {
    const response = await api.post('/devices/register', deviceData);
    return response.data;
  },

  syncDevice: async (deviceId) => {
    const response = await api.post(`/devices/sync/${deviceId}`);
    return response.data;
  },
};

export default biometricService;
