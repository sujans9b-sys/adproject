import { describe, it, expect, vi, beforeEach } from 'vitest';
import authService from '../services/authService';
import api from '../services/api';

vi.mock('../services/api');

describe('authService Module', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('login saves JWT token and user profile in localStorage on success', async () => {
    const mockResponse = {
      data: {
        token: 'mock-jwt-bearer-token',
        id: 1,
        name: 'School Admin',
        email: 'admin@school.com',
        role: 'ADMIN',
        gradeBand: '10-A',
      },
    };

    api.post.mockResolvedValueOnce(mockResponse);

    const result = await authService.login('admin@school.com', 'password123');

    expect(api.post).toHaveBeenCalledWith('/auth/login', {
      email: 'admin@school.com',
      password: 'password123',
    });
    expect(localStorage.getItem('token')).toBe('mock-jwt-bearer-token');
    expect(JSON.parse(localStorage.getItem('user'))).toEqual({
      id: 1,
      name: 'School Admin',
      email: 'admin@school.com',
      role: 'ADMIN',
      gradeBand: '10-A',
    });
    expect(result.token).toBe('mock-jwt-bearer-token');
  });

  it('logout removes token and user profile from localStorage', () => {
    localStorage.setItem('token', 'some-token');
    localStorage.setItem('user', JSON.stringify({ name: 'Admin' }));

    authService.logout();

    expect(localStorage.getItem('token')).toBeNull();
    expect(localStorage.getItem('user')).toBeNull();
  });
});
