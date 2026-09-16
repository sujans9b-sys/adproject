import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { X, Save, AlertTriangle } from 'lucide-react';

const overrideSchema = yup.object({
  status: yup.string().required('Select an attendance status'),
  modificationReason: yup
    .string()
    .required('Reason is required for attendance modification')
    .min(3, 'Modification reason must not be blank'),
}).required();

const AttendanceOverrideModal = ({ isOpen, onClose, onSubmit, studentName, currentStatus, loading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(overrideSchema),
    defaultValues: {
      status: currentStatus || 'EXCUSED',
      modificationReason: '',
    },
  });

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.7)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1rem',
    }}>
      <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '480px', padding: '2rem', position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer' }}>
          <X size={20} />
        </button>

        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <AlertTriangle size={20} color="var(--color-warning)" /> Override Attendance Record
        </h3>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
          Modifying record for <strong>{studentName || 'Student'}</strong>
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label className="form-label">New Attendance Status</label>
            <select className="form-select" {...register('status')}>
              <option value="PRESENT">PRESENT</option>
              <option value="ABSENT">ABSENT</option>
              <option value="LATE">LATE</option>
              <option value="EXCUSED">EXCUSED</option>
            </select>
            {errors.status && <span style={{ color: '#fca5a5', fontSize: '0.8rem' }}>{errors.status.message}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Mandatory Modification Reason</label>
            <textarea
              rows={3}
              className="form-textarea"
              placeholder="e.g. Parent provided valid doctor's excuse note..."
              {...register('modificationReason')}
            />
            {errors.modificationReason && (
              <span style={{ color: '#fca5a5', fontSize: '0.8rem', marginTop: '0.2rem' }}>
                {errors.modificationReason.message}
              </span>
            )}
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <div className="spinner"></div> : <><Save size={16} /> Save Override</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AttendanceOverrideModal;
