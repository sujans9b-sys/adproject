import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import TimetableGrid from '../pages/student/TimetableGrid';
import api from '../services/api';

vi.mock('../services/api');
vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    user: { id: 1, name: 'Alex Student', gradeBand: '10-A' },
    role: 'STUDENT',
  }),
}));

describe('TimetableGrid Component', () => {
  it('renders timetable slots correctly from API mock data', async () => {
    const mockSlots = [
      {
        id: 101,
        classSection: '10-A',
        day: 'MON',
        period: 1,
        subject: 'Physics',
        teacher: { name: 'Dr. John' },
        roomId: 'LAB-301',
      },
    ];

    api.get.mockImplementation((url) => {
      if (url.includes('/users/teachers')) {
        return Promise.resolve({ data: [{ id: 1, name: 'Dr. John', subject: 'Physics', gradeBand: '10-A' }] });
      }
      return Promise.resolve({ data: mockSlots });
    });

    render(
      <BrowserRouter>
        <TimetableGrid />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Physics')).toBeInTheDocument();
      expect(screen.getByText('Dr. John')).toBeInTheDocument();
      expect(screen.getByText('LAB-301')).toBeInTheDocument();
    });
  });
});
