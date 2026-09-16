import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Mail, Lock, LogIn, ShieldAlert, Eye, EyeOff } from 'lucide-react';

const loginSchema = yup.object({
  email: yup
    .string()
    .required('Email address is required')
    .email('Please enter a valid email format'),
  password: yup
    .string()
    .required('Password is required'),
}).required();

const LoginForm = ({ onSubmit, loading, errorMsg }) => {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {errorMsg && (
        <div style={{
          background: 'var(--color-danger-bg)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          color: '#fca5a5',
          padding: '0.75rem 1rem',
          borderRadius: 'var(--radius-md)',
          marginBottom: '1.5rem',
          fontSize: '0.875rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <ShieldAlert size={16} /> {errorMsg}
        </div>
      )}

      <div className="form-group">
        <label className="form-label">Email Address</label>
        <div style={{ position: 'relative' }}>
          <input
            type="email"
            className="form-input"
            placeholder="admin@school.com"
            {...register('email')}
            style={{ paddingLeft: '2.5rem' }}
          />
          <Mail size={18} style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-dim)' }} />
        </div>
        {errors.email && <span style={{ color: '#fca5a5', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.email.message}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Password</label>
        <div style={{ position: 'relative' }}>
          <input
            type={showPassword ? 'text' : 'password'}
            className="form-input"
            placeholder="••••••••"
            {...register('password')}
            style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
          />
          <Lock size={18} style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-dim)' }} />
          
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: 'absolute',
              right: '0.9rem',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              color: 'var(--color-text-dim)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
            }}
            title={showPassword ? 'Hide Password' : 'Show Password'}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && <span style={{ color: '#fca5a5', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.password.message}</span>}
      </div>

      <button
        type="submit"
        className="btn btn-primary"
        disabled={loading}
        style={{ width: '100%', marginTop: '1rem', padding: '0.85rem' }}
      >
        {loading ? <div className="spinner"></div> : <><LogIn size={18} /> Sign In</>}
      </button>
    </form>
  );
};

export default LoginForm;
