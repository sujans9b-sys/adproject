import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      padding: '1.25rem 2rem',
      borderTop: 'var(--glass-border)',
      background: 'rgba(15, 23, 42, 0.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '1rem',
      fontSize: '0.85rem',
      color: 'var(--color-text-muted)'
    }}>
      <div>
        © 2024 School Timetable and Attendance Management System. All rights reserved.
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        <a href="#privacy" style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }} onClick={e => e.preventDefault()}>
          Privacy Policy
        </a>
        <span>•</span>
        <a href="#terms" style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }} onClick={e => e.preventDefault()}>
          Terms of Service
        </a>
        <span>•</span>
        <a href="#support" style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }} onClick={e => e.preventDefault()}>
          Support & Compliance
        </a>
      </div>
    </footer>
  );
};

export default Footer;
