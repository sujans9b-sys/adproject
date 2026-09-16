import React from 'react';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';

const Toast = ({ message, type = 'info', onClose }) => {
  if (!message) return null;

  const bg = type === 'success' ? 'var(--color-success-bg)' : type === 'error' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(59, 130, 246, 0.15)';
  const color = type === 'success' ? '#6ee7b7' : type === 'error' ? '#fca5a5' : '#93c5fd';

  return (
    <div style={{
      padding: '0.75rem 1rem',
      borderRadius: 'var(--radius-md)',
      fontSize: '0.875rem',
      background: bg,
      color: color,
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      marginBottom: '1rem'
    }}>
      {type === 'success' ? <CheckCircle size={16} /> : type === 'error' ? <AlertCircle size={16} /> : <Info size={16} />}
      <span>{message}</span>
    </div>
  );
};

export default Toast;
