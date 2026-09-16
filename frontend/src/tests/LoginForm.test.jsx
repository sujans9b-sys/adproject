import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import LoginForm from '../components/forms/LoginForm';

describe('LoginForm Component', () => {
  it('renders email and password inputs correctly', () => {
    render(<LoginForm onSubmit={() => {}} loading={false} errorMsg="" />);
    
    expect(screen.getByPlaceholderText('admin@school.com')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('••••••••')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('displays validation error message when email format is invalid', async () => {
    render(<LoginForm onSubmit={() => {}} loading={false} errorMsg="" />);
    
    const emailInput = screen.getByPlaceholderText('admin@school.com');
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    
    const submitBtn = screen.getByRole('button', { name: /sign in/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText(/please enter a valid email format/i)).toBeInTheDocument();
    });
  });

  it('submits valid form data', async () => {
    const mockOnSubmit = vi.fn();
    render(<LoginForm onSubmit={mockOnSubmit} loading={false} errorMsg="" />);

    fireEvent.change(screen.getByPlaceholderText('admin@school.com'), { target: { value: 'admin@school.com' } });
    fireEvent.change(screen.getByPlaceholderText('••••••••'), { target: { value: 'password123' } });

    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith(
        { email: 'admin@school.com', password: 'password123' },
        expect.anything()
      );
    });
  });
});
