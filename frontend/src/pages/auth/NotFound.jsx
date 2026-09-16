import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <div className="glass-card animate-fade-in" style={{ padding: '3rem', maxWidth: '460px', width: '100%' }}>
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: 'var(--color-primary-light)',
          color: 'var(--color-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem auto'
        }}>
          <HelpCircle size={40} />
        </div>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }} className="gradient-text">404 - Page Not Found</h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', fontSize: '0.95rem' }}>
          The URL route you are looking for does not exist or has been moved.
        </p>
        <Link to="/login" className="btn btn-primary" style={{ width: '100%' }}>
          <Home size={18} /> Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
