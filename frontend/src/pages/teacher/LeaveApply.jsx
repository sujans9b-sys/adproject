import React, { useState } from 'react';
import api from '../../services/api';
import { Calendar, Send, CheckCircle2 } from 'lucide-react';

const LeaveApply = () => {
  const [formData, setFormData] = useState({
    leaveType: 'CL',
    fromDate: '',
    toDate: '',
    reason: '',
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setLoading(true);

    try {
      await api.post('/leave', formData);
      setSuccessMsg('Leave application submitted successfully for principal review!');
      setFormData({ leaveType: 'CL', fromDate: '', toDate: '', reason: '' });
    } catch (err) {
      alert('Error applying for leave: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.85rem' }}>Staff Leave Application</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
          Submit casual, sick, or earned leave applications for administrative approval
        </p>
      </div>

      {successMsg && (
        <div style={{ padding: '1rem', background: 'var(--color-success-bg)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: 'var(--radius-md)', color: '#6ee7b7', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckCircle2 size={20} /> {successMsg}
        </div>
      )}

      <div className="glass-card" style={{ padding: '2rem', maxWidth: '600px' }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Leave Category</label>
            <select name="leaveType" className="form-select" value={formData.leaveType} onChange={handleChange}>
              <option value="CL">Casual Leave (CL)</option>
              <option value="SL">Sick Leave (SL)</option>
              <option value="PL">Privilege / Earned Leave (PL)</option>
              <option value="COMP_OFF">Compensatory Off (COMP_OFF)</option>
              <option value="ON_DUTY">On Duty (ON_DUTY)</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">From Date</label>
              <input type="date" name="fromDate" className="form-input" value={formData.fromDate} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label className="form-label">To Date</label>
              <input type="date" name="toDate" className="form-input" value={formData.toDate} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Reason for Absence</label>
            <textarea name="reason" rows={4} className="form-textarea" placeholder="Provide detailed reason for absence..." value={formData.reason} onChange={handleChange} required />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', marginTop: '1rem' }}>
            {loading ? <div className="spinner"></div> : <><Send size={18} /> Submit Application</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeaveApply;
