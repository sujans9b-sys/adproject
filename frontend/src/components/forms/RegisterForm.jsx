import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { UserPlus, ShieldAlert, Eye, EyeOff, Lock } from 'lucide-react';

const registerSchema = yup.object({
  name: yup
    .string()
    .required('Full name is required')
    .matches(/^[a-zA-Z\s]{2,100}$/, 'Name must not contain special characters or numbers'),
  email: yup
    .string()
    .required('Email address is required')
    .email('Please enter a valid email format'),
  phone: yup
    .string()
    .required('Phone number is required')
    .matches(/^[0-9]{10}$/, 'Phone Number must be exactly 10 digits long'),
  password: yup
    .string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters long'),
  role: yup
    .string()
    .required('Please select an account role'),
  admissionOrEmployeeNo: yup.string().optional(),
  gradeBand: yup.string().optional(),
}).required();

const RegisterForm = ({ onSubmit, loading, errorMsg }) => {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      role: 'STUDENT',
      gradeBand: '10-A',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {errorMsg && (
        <div style={{
          background: 'var(--color-danger-bg)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          color: '#fca5a5',
          padding: '0.75rem',
          borderRadius: 'var(--radius-md)',
          marginBottom: '1rem',
          fontSize: '0.875rem'
        }}>
          <ShieldAlert size={16} /> {errorMsg}
        </div>
      )}

      <div className="form-group">
        <label className="form-label">Full Name</label>
        <input type="text" className="form-input" placeholder="Alex Smith" {...register('name')} />
        {errors.name && <span style={{ color: '#fca5a5', fontSize: '0.8rem', marginTop: '0.2rem' }}>{errors.name.message}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Email Address</label>
        <input type="email" className="form-input" placeholder="alex@school.com" {...register('email')} />
        {errors.email && <span style={{ color: '#fca5a5', fontSize: '0.8rem', marginTop: '0.2rem' }}>{errors.email.message}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Phone Number (10 Digits)</label>
        <input type="text" className="form-input" placeholder="9876543210" {...register('phone')} />
        {errors.phone && <span style={{ color: '#fca5a5', fontSize: '0.8rem', marginTop: '0.2rem' }}>{errors.phone.message}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Password</label>
        <div style={{ position: 'relative' }}>
          <input
            type={showPassword ? 'text' : 'password'}
            className="form-input"
            placeholder="••••••••"
            {...register('password')}
            style={{ paddingRight: '2.5rem' }}
          />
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
        {errors.password && <span style={{ color: '#fca5a5', fontSize: '0.8rem', marginTop: '0.2rem' }}>{errors.password.message}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Select Account Role</label>
        <select className="form-select" {...register('role')}>
          <option value="STUDENT">Student</option>
          <option value="TEACHER">Teacher</option>
          <option value="CLASS_TEACHER">Class Teacher</option>
          <option value="PARENT">Parent</option>
          <option value="PRINCIPAL">Principal</option>
          <option value="ADMIN">Admin</option>
        </select>
        {errors.role && <span style={{ color: '#fca5a5', fontSize: '0.8rem', marginTop: '0.2rem' }}>{errors.role.message}</span>}
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', marginTop: '1rem', padding: '0.85rem' }}>
        {loading ? <div className="spinner"></div> : <><UserPlus size={18} /> Register Account</>}
      </button>
    </form>
  );
};

export default RegisterForm;
