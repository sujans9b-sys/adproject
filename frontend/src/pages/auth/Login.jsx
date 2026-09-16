import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoginForm from '../../components/forms/LoginForm';

const Login = () => {
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (data) => {
    setErrorMsg('');
    setLoading(true);

    const result = await login(data.email, data.password);
    setLoading(false);

    if (result.success) {
      const role = result.user.role;
      let targetPath = '/student/dashboard';

      if (['ADMIN', 'PRINCIPAL'].includes(role)) {
        targetPath = '/admin/dashboard';
      } else if (['TEACHER', 'CLASS_TEACHER'].includes(role)) {
        targetPath = '/teacher/dashboard';
      } else if (role === 'PARENT') {
        targetPath = '/parent/portal';
      }

      // Ensure target path is explicitly authorized for user's role
      const fromPath = location.state?.from?.pathname;
      if (fromPath && !fromPath.includes('/unauthorized') && !fromPath.includes('/login')) {
        if (['ADMIN', 'PRINCIPAL'].includes(role)) {
          if (fromPath.startsWith('/admin') || fromPath.startsWith('/timetable') || fromPath.startsWith('/leave') || fromPath.startsWith('/devices') || fromPath.startsWith('/reports') || fromPath.startsWith('/calendar') || fromPath.startsWith('/parent')) {
            targetPath = fromPath;
          }
        } else if (['TEACHER', 'CLASS_TEACHER'].includes(role)) {
          if (fromPath.startsWith('/teacher') || fromPath === '/attendance/mark' || fromPath === '/leave/apply' || fromPath === '/timetable/view' || fromPath === '/calendar/holidays') {
            targetPath = fromPath;
          }
        } else if (role === 'PARENT') {
          if (fromPath.startsWith('/parent') || fromPath === '/timetable/view' || fromPath === '/calendar/holidays') {
            targetPath = fromPath;
          }
        } else if (role === 'STUDENT') {
          if (fromPath.startsWith('/student') || fromPath === '/timetable/view' || fromPath === '/calendar/holidays') {
            targetPath = fromPath;
          }
        }
      }

      navigate(targetPath, { replace: true });
    } else {
      setErrorMsg(result.message);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      background: 'radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.15) 0%, var(--color-bg-main) 70%)'
    }}>
      <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '440px', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <img
            src="/school_logo.jpg"
            alt="School Emblem Logo"
            style={{
              height: '84px',
              width: 'auto',
              objectFit: 'contain',
              marginBottom: '0.75rem',
              borderRadius: '12px',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          />
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#ffffff', margin: '0.35rem 0' }}>
            Smart School International Academy
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
            Sign in to access your portal & dashboard
          </p>
        </div>

        <LoginForm onSubmit={handleLogin} loading={loading} errorMsg={errorMsg} />

        <div style={{ marginTop: '1.75rem', textAlign: 'center', fontSize: '0.825rem', color: 'var(--color-text-muted)', borderTop: 'var(--glass-border)', paddingTop: '1.25rem' }}>
          Portal login access is managed exclusively by <strong>School Administration</strong>. Parents can sign in using their registered mobile number or email ID.
        </div>
      </div>
    </div>
  );
};

export default Login;
