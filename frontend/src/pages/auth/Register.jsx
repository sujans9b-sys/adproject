import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

const Register = () => {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      background: 'radial-gradient(circle at 50% 50%, rgba(239, 68, 68, 0.15) 0%, var(--color-bg-main) 70%)'
    }}>
      <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '480px', padding: '2.5rem', textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', padding: '1rem', background: 'rgba(239, 68, 68, 0.15)', borderRadius: '50%', color: '#ef4444', marginBottom: '1.25rem' }}>
          <ShieldAlert size={36} />
        </div>

        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Self-Registration Disabled</h2>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.925rem', lineHeight: '1.6', marginBottom: '1.75rem' }}>
          Public user account creation is restricted. Student and Teacher login credentials are provisioned exclusively by the <strong>School Administrator</strong>.
        </p>

        <Link to="/login" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <ArrowLeft size={16} /> Return to Portal Login
        </Link>
      </div>
    </div>
  );
};

export default Register;
