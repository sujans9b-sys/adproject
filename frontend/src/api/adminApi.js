import api from '../services/api';

export const getAdminMetrics = () => api.get('/dashboard/metrics?role=ADMIN');
export const getAllUsers = () => api.get('/users');
export const getAllTeachers = () => api.get('/users/teachers');
export const getStudentsByRole = () => api.get('/users/role/STUDENT');
export const getUsersByRole = (role) => api.get(`/users/role/${role}`);
export const createUser = (userData) => api.post('/users', userData);
export const updateUser = (id, userData) => api.put(`/users/${id}`, userData);
export const deleteUser = (id) => api.delete(`/users/${id}`);

export default {
  getAdminMetrics,
  getAllUsers,
  getAllTeachers,
  getStudentsByRole,
  getUsersByRole,
  createUser,
  updateUser,
  deleteUser
};
