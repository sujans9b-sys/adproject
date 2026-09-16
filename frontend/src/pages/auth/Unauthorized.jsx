import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Unauthorized = () => {
  const { role, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleReturn = () => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
      return;
    }

    if (['ADMIN', 'PRINCIPAL'].includes(role)) {
      navigate('/admin/dashboard', { replace: true });
    } else if (['TEACHER', 'CLASS_TEACHER'].includes(role)) {
      navigate('/teacher/dashboard', { replace: true });
    } else {
      navigate('/student/dashboard', { replace: true });
    }
  };

  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '2rem'
    }}>
      <div className="glass-card animate-fade-in" style={{ padding: '3rem', maxWidth: '480px', width: '100%' }}>
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: 'var(--color-danger-bg)',
          color: 'var(--color-danger)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem auto'
        }}>
          <ShieldAlert size={40} />
        </div>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>403 - Access Denied</h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', fontSize: '0.95rem' }}>
          You do not have the required role permissions to access this page. Please contact your system administrator.
        </p>
        <button onClick={handleReturn} className="btn btn-primary" style={{ width: '100%' }}>
          <ArrowLeft size={18} /> Return to Your Dashboard
        </button>
      </div>
    </div>
  );
};

export default Unauthorized;
