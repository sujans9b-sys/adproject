import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Send } from 'lucide-react';

const leaveSchema = yup.object({
  leaveType: yup.string().required('Select a leave category'),
  fromDate: yup.string().required('From Date is required'),
  toDate: yup.string().required('To Date is required'),
  reason: yup.string().required('Reason for absence is required').min(5, 'Reason must be at least 5 characters long'),
}).required();

const LeaveApplicationForm = ({ onSubmit, loading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(leaveSchema),
    defaultValues: {
      leaveType: 'CL',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="form-group">
        <label className="form-label">Leave Category</label>
        <select className="form-select" {...register('leaveType')}>
          <option value="CL">Casual Leave (CL)</option>
          <option value="SL">Sick Leave (SL)</option>
          <option value="PL">Privilege / Earned Leave (PL)</option>
          <option value="COMP_OFF">Compensatory Off (COMP_OFF)</option>
          <option value="ON_DUTY">On Duty (ON_DUTY)</option>
        </select>
        {errors.leaveType && <span style={{ color: '#fca5a5', fontSize: '0.8rem' }}>{errors.leaveType.message}</span>}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group">
          <label className="form-label">From Date</label>
          <input type="date" className="form-input" {...register('fromDate')} />
          {errors.fromDate && <span style={{ color: '#fca5a5', fontSize: '0.8rem' }}>{errors.fromDate.message}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">To Date</label>
          <input type="date" className="form-input" {...register('toDate')} />
          {errors.toDate && <span style={{ color: '#fca5a5', fontSize: '0.8rem' }}>{errors.toDate.message}</span>}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Reason for Absence</label>
        <textarea rows={4} className="form-textarea" placeholder="Provide detailed reason..." {...register('reason')} />
        {errors.reason && <span style={{ color: '#fca5a5', fontSize: '0.8rem' }}>{errors.reason.message}</span>}
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', marginTop: '1rem' }}>
        {loading ? <div className="spinner"></div> : <><Send size={18} /> Submit Application</>}
      </button>
    </form>
  );
};

export default LeaveApplicationForm;
