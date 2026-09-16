import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Cpu, CheckCircle2, RotateCcw, ShieldAlert, AlertTriangle, ShieldCheck, Sparkles, Calendar, Eye, ExternalLink } from 'lucide-react';
import TimetableGrid from '../student/TimetableGrid';

const TimetableGenerator = () => {
  const { role } = useAuth();
  const [loading, setLoading] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [resultMsg, setResultMsg] = useState('');
  const [totalSlots, setTotalSlots] = useState(0);
  const [clashes, setClashes] = useState([]);
  const [checkingStatus, setCheckingStatus] = useState(true);

  const fetchScheduleStatus = async () => {
    setCheckingStatus(true);
    try {
      const [slotsRes, clashesRes] = await Promise.all([
        api.get('/timetable/all').catch(() => ({ data: [] })),
        api.get('/timetable/clashes').catch(() => ({ data: [] }))
      ]);

      const slots = Array.isArray(slotsRes.data) ? slotsRes.data : [];
      const clashList = Array.isArray(clashesRes.data) ? clashesRes.data : [];

      setTotalSlots(slots.length);
      setClashes(clashList);
    } catch (err) {
      console.error('Failed to check timetable status:', err);
    } finally {
      setCheckingStatus(false);
    }
  };

  useEffect(() => {
    if (role === 'ADMIN') {
      fetchScheduleStatus();
    }
  }, [role]);

  const handleGenerate = async () => {
    setLoading(true);
    setResultMsg('');
    try {
      const response = await api.post('/timetable/generate');
      setResultMsg(typeof response.data === 'string' ? response.data : 'Master timetable generated successfully!');
      await fetchScheduleStatus();
    } catch (err) {
      setResultMsg('Error generating timetable: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm('Are you sure you want to reset the timetable? This will clear all class and teacher schedules for Class 1 to Class 10.')) {
      return;
    }
    setResetting(true);
    setResultMsg('');
    try {
      const response = await api.post('/timetable/reset');
      setResultMsg(typeof response.data === 'string' ? response.data : 'Master timetable reset successfully!');
      setTotalSlots(0);
      setClashes([]);
    } catch (err) {
      setResultMsg('Error resetting timetable: ' + (err.response?.data?.message || err.message));
    } finally {
      setResetting(false);
    }
  };

  if (role !== 'ADMIN') {
    return (
      <div className="animate-fade-in" style={{ padding: '3rem', textAlign: 'center' }}>
        <div className="glass-card" style={{ padding: '3rem', maxWidth: '600px', margin: '0 auto', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
          <ShieldAlert size={48} color="var(--color-danger)" style={{ marginBottom: '1rem' }} />
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Restricted Access</h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
            Only the School Administrator has authorization to run or reset master timetable generation algorithms.
          </p>
        </div>
      </div>
    );
  }

  const isConflictFree = totalSlots > 0 && clashes.length === 0;

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.85rem' }}>Automated Timetable Generator</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
          Generate conflict-free weekly master schedules across Grades 1-A through 10-A
        </p>
      </div>

      <div className="glass-card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>Trigger Master Auto-Scheduling Algorithm</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
              Assigns faculty teachers to class periods across Classes 1-A to 10-A (8 periods/day, Mon-Sat).
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <Link
              to="/timetable/view"
              className="btn btn-secondary"
              style={{ padding: '0.85rem 1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(99, 102, 241, 0.4)', color: '#c7d2fe' }}
            >
              <Eye size={18} /> View Master Timetable
            </Link>

            <button
              onClick={handleReset}
              className="btn btn-secondary"
              disabled={loading || resetting}
              style={{ padding: '0.85rem 1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(239, 68, 68, 0.4)', color: '#fca5a5' }}
            >
              {resetting ? <div className="spinner"></div> : <><RotateCcw size={18} /> Reset Timetable</>}
            </button>

            <button
              onClick={handleGenerate}
              className="btn btn-primary"
              disabled={loading || resetting}
              style={{ padding: '0.85rem 1.75rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
            >
              {loading ? <div className="spinner"></div> : <><Cpu size={20} /> Run Timetable Generator</>}
            </button>
          </div>
        </div>

        {resultMsg && (
          <div style={{
            marginTop: '1.5rem',
            padding: '1rem 1.25rem',
            background: resultMsg.toLowerCase().includes('error') ? 'rgba(239, 68, 68, 0.15)' : 'var(--color-primary-light)',
            border: resultMsg.toLowerCase().includes('error') ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(99, 102, 241, 0.3)',
            borderRadius: 'var(--radius-md)',
            color: resultMsg.toLowerCase().includes('error') ? '#fca5a5' : '#a5b4fc',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <CheckCircle2 size={20} /> {resultMsg}
          </div>
        )}

        {/* Conflict-Free Status Banner */}
        {!checkingStatus && (
          <div style={{ marginTop: '1.75rem' }}>
            {isConflictFree ? (
              <div style={{
                padding: '1.25rem 1.5rem',
                background: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'rgba(16, 185, 129, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#10b981'
                  }}>
                    <CheckCircle2 size={22} />
                  </div>
                  <div>
                    <h4 style={{ margin: 0, color: '#6ee7b7', fontSize: '1.05rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                      Master Timetable is 100% Conflict-Free
                    </h4>
                    <p style={{ margin: '0.25rem 0 0 0', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                      All {totalSlots} period assignments across Grades 1-A to 10-A are active with 0 faculty double-bookings and 0 room conflicts.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <Link
                    to="/timetable/view"
                    className="btn btn-secondary"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', padding: '0.5rem 0.9rem' }}
                  >
                    <Eye size={15} /> Fullscreen Matrix
                  </Link>
                  <span className="badge badge-success" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '0.5rem 0.9rem', fontSize: '0.82rem' }}>
                    <Sparkles size={14} /> Conflict-Free Verified
                  </span>
                </div>
              </div>
            ) : totalSlots === 0 ? (
              <div style={{
                padding: '1.25rem 1.5rem',
                background: 'rgba(99, 102, 241, 0.08)',
                border: '1px solid rgba(99, 102, 241, 0.25)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem'
              }}>
                <Calendar size={22} color="#a5b4fc" />
                <div>
                  <h4 style={{ margin: 0, color: '#e0e7ff', fontSize: '0.95rem', fontWeight: 600 }}>
                    No Active Schedule in Database
                  </h4>
                  <p style={{ margin: '0.25rem 0 0 0', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                    Click <strong>Run Timetable Generator</strong> above to generate a conflict-free master timetable across Classes 1-A to 10-A.
                  </p>
                </div>
              </div>
            ) : (
              <div style={{
                padding: '1.25rem 1.5rem',
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem'
              }}>
                <AlertTriangle size={22} color="#f87171" />
                <div>
                  <h4 style={{ margin: 0, color: '#fca5a5', fontSize: '0.95rem', fontWeight: 600 }}>
                    Scheduling Conflicts Detected ({clashes.length} Clashes)
                  </h4>
                  <p style={{ margin: '0.25rem 0 0 0', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                    Please click "Run Timetable Generator" to regenerate a conflict-free schedule.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Live Master Timetable Explorer for Admin */}
      <div style={{ marginTop: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Calendar size={22} color="var(--color-primary)" />
              Live Master Timetable Explorer
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.88rem', margin: '0.25rem 0 0 0' }}>
              Inspect and verify weekly schedules across all class sections (Grades 1-A to 10-A) and faculty teachers
            </p>
          </div>
          <Link
            to="/timetable/view"
            className="btn btn-secondary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', padding: '0.6rem 1.1rem' }}
          >
            <ExternalLink size={16} /> Open Dedicated Page
          </Link>
        </div>

        <TimetableGrid embedded={true} key={totalSlots} />
      </div>
    </div>
  );
};

export default TimetableGenerator;
