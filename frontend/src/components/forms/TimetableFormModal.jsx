import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { X, Save, AlertOctagon } from 'lucide-react';

const slotSchema = yup.object({
  classSection: yup.string().required('Class section is required'),
  day: yup.string().required('Day is required'),
  period: yup.number().required('Period number is required').min(1).max(8),
  subject: yup.string().required('Subject name is required'),
  teacherId: yup.number().required('Teacher ID is required'),
  roomId: yup.string().required('Room ID is required'),
}).required();

const TimetableFormModal = ({ isOpen, onClose, onSubmit, clashError, loading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(slotSchema),
    defaultValues: {
      classSection: '10-A',
      day: 'MON',
      period: 1,
      subject: 'Mathematics',
      teacherId: 3,
      roomId: 'LAB-101',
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
      background: 'rgba(0, 0, 0, 0.75)',
      backdropFilter: 'blur(5px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1rem',
    }}>
      <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '520px', padding: '2rem', position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer' }}>
          <X size={20} />
        </button>

        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Assign Timetable Slot</h3>

        {clashError && (
          <div style={{
            background: 'var(--color-danger-bg)',
            border: '1px solid rgba(239, 68, 68, 0.4)',
            color: '#fca5a5',
            padding: '0.85rem 1rem',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.25rem',
            fontSize: '0.875rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}>
            <AlertOctagon size={18} /> {clashError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Class Section</label>
              <input type="text" className="form-input" placeholder="10-A" {...register('classSection')} />
              {errors.classSection && <span style={{ color: '#fca5a5', fontSize: '0.8rem' }}>{errors.classSection.message}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Day of Week</label>
              <select className="form-select" {...register('day')}>
                <option value="MON">MON</option>
                <option value="TUE">TUE</option>
                <option value="WED">WED</option>
                <option value="THU">THU</option>
                <option value="FRI">FRI</option>
                <option value="SAT">SAT</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Period (1 - 8)</label>
              <input type="number" className="form-input" min={1} max={8} {...register('period')} />
              {errors.period && <span style={{ color: '#fca5a5', fontSize: '0.8rem' }}>{errors.period.message}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Subject</label>
              <input type="text" className="form-input" placeholder="Physics" {...register('subject')} />
              {errors.subject && <span style={{ color: '#fca5a5', fontSize: '0.8rem' }}>{errors.subject.message}</span>}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Teacher ID</label>
              <input type="number" className="form-input" {...register('teacherId')} />
              {errors.teacherId && <span style={{ color: '#fca5a5', fontSize: '0.8rem' }}>{errors.teacherId.message}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Room / Lab ID</label>
              <input type="text" className="form-input" placeholder="LAB-301" {...register('roomId')} />
              {errors.roomId && <span style={{ color: '#fca5a5', fontSize: '0.8rem' }}>{errors.roomId.message}</span>}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <div className="spinner"></div> : <><Save size={16} /> Save Slot</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TimetableFormModal;
