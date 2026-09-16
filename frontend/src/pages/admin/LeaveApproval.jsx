import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { UserCheck, Check, X, Users } from 'lucide-react';

const LeaveApproval = () => {
  const [pendingLeaves, setPendingLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPendingLeaves = async () => {
    try {
      const response = await api.get('/leave/pending');
      setPendingLeaves(response.data);
    } catch (err) {
      console.error('Failed to load pending leaves:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingLeaves();
  }, []);

  const handleApprove = async (id) => {
    try {
      await api.put(`/leave/${id}/approve`);
      fetchPendingLeaves();
    } catch (err) {
      alert('Failed to approve leave application');
    }
  };

  const handleReject = async (id) => {
    try {
      await api.put(`/leave/${id}/reject`);
      fetchPendingLeaves();
    } catch (err) {
      alert('Failed to reject leave application');
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.85rem' }}>Staff Leave Approvals</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
          Principal approval queue for teacher leave requests with substitute assignment
        </p>
      </div>

      <div className="glass-card" style={{ padding: '1.75rem' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
            <div className="spinner"></div>
          </div>
        ) : pendingLeaves.length === 0 ? (
          <div style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
            No pending leave requests requiring principal approval.
          </div>
        ) : (
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Teacher Name</th>
                  <th>Leave Type</th>
                  <th>From Date</th>
                  <th>To Date</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingLeaves.map((app) => (
                  <tr key={app.id}>
                    <td>#{app.id}</td>
                    <td style={{ fontWeight: 600 }}>{app.teacher?.name || 'Staff Member'}</td>
                    <td><span className="badge badge-warning">{app.leaveType}</span></td>
                    <td>{app.fromDate}</td>
                    <td>{app.toDate}</td>
                    <td>{app.reason}</td>
                    <td><span className="badge badge-primary">{app.status}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button onClick={() => handleApprove(app.id)} className="btn btn-primary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }}>
                          <Check size={14} /> Approve
                        </button>
                        <button onClick={() => handleReject(app.id)} className="btn btn-danger" style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }}>
                          <X size={14} /> Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeaveApproval;
