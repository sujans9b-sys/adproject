import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Clock, Users, Calendar, AlertTriangle, BookOpen, CalendarX, Cpu, Lock, UserCheck, ShieldCheck, Printer, Download } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

const TimetableGrid = ({ embedded = false }) => {
  const { user, role } = useAuth();
  
  const normalizeSection = (val) => {
    if (!val) return '1-A';
    let str = String(val).trim();
    if (/^\d+$/.test(str)) return `${str}-A`;
    if (str.startsWith('Class ')) str = str.replace('Class ', '');
    if (str.startsWith('Grade ')) str = str.replace('Grade ', '');
    if (!str.endsWith('-A') && !str.endsWith('A')) str = `${str}-A`;
    return str.replace(' A', '-A');
  };

  const isStudent = ['STUDENT', 'PARENT'].includes(role);
  const isTeacher = ['TEACHER', 'CLASS_TEACHER'].includes(role);
  const isAdminOrPrincipal = ['ADMIN', 'PRINCIPAL'].includes(role);
  const userGrade = normalizeSection(user?.gradeBand || '1-A');

  // Teachers are strictly in 'teacher' view mode (their own schedule); Students are strictly in 'class' view mode
  const [viewMode, setViewMode] = useState(isTeacher ? 'teacher' : 'class');
  const [classSection, setClassSection] = useState(userGrade);
  const [selectedTeacherId, setSelectedTeacherId] = useState(isTeacher ? String(user?.id) : '');
  const [teachersList, setTeachersList] = useState([]);
  const [timetableSlots, setTimetableSlots] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch list of faculty teachers ONLY for Admin & Principal
  useEffect(() => {
    if (!isAdminOrPrincipal) return;

    const fetchTeachers = async () => {
      try {
        const response = await api.get('/users/teachers');
        const list = response.data || [];
        setTeachersList(list);
        if (list.length > 0 && !selectedTeacherId) {
          setSelectedTeacherId(String(list[0].id));
        }
      } catch (err) {
        console.error('Failed to fetch teachers list:', err);
      }
    };

    fetchTeachers();
  }, [isAdminOrPrincipal, selectedTeacherId]);

  useEffect(() => {
    const fetchTimetable = async () => {
      setLoading(true);
      
      try {
        if (isStudent) {
          // Students strictly view their own enrolled class
          let response = await api.get(`/timetable/class/${encodeURIComponent(userGrade)}`);
          setTimetableSlots(response.data || []);
        } else if (isTeacher) {
          // All Teachers strictly view ONLY their own personal teaching schedule
          let response = await api.get(`/timetable/teacher/${user?.id}`);
          setTimetableSlots(response.data || []);
        } else if (isAdminOrPrincipal) {
          // Admin & Principal have full oversight across all classes and teachers
          if (viewMode === 'class') {
            const targetSec = normalizeSection(classSection);
            let response = await api.get(`/timetable/class/${encodeURIComponent(targetSec)}`);
            setTimetableSlots(response.data || []);
          } else {
            const tId = selectedTeacherId || (teachersList.length > 0 ? teachersList[0].id : null);
            if (tId) {
              let response = await api.get(`/timetable/teacher/${tId}`);
              setTimetableSlots(response.data || []);
            } else {
              setTimetableSlots([]);
            }
          }
        }
      } catch (err) {
        console.warn('Backend timetable fetch notice:', err.message);
        setTimetableSlots([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTimetable();
  }, [viewMode, classSection, selectedTeacherId, isStudent, isTeacher, isAdminOrPrincipal, user, userGrade, teachersList]);

  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const periods = [1, 2, 3, 4, 5, 6, 7, 8];

  const getSlotForPeriodAndDay = (day, period) => {
    return timetableSlots.find(
      s => s.day && s.day.toUpperCase() === day.toUpperCase() && Number(s.period) === Number(period)
    );
  };

  const selectedTeacherObj = teachersList.find(t => String(t.id) === String(selectedTeacherId));
  const activeClassTitle = isStudent ? userGrade : (isTeacher ? normalizeSection(user?.gradeBand || '1-A') : normalizeSection(classSection || '1-A'));

  return (
    <div className="animate-fade-in">
      {!embedded && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.85rem' }}>
              {isStudent
                ? `My Class Timetable (Grade ${activeClassTitle})`
                : isTeacher
                ? `My Teaching Schedule (${user?.name})`
                : viewMode === 'class'
                ? `Class Timetable (Grade ${activeClassTitle})`
                : `Teacher Timetable (${selectedTeacherObj?.name || 'Faculty'})`}
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
              {isStudent
                ? `Personal weekly 8-period timetable schedule for ${user?.name || 'Student'} — Class ${activeClassTitle} (Monday to Saturday)`
                : isTeacher
                ? `Personal weekly 8-period teaching schedule for ${user?.name} — ${user?.subject || 'Subject'} (${user?.gradeBand ? 'Class ' + user.gradeBand : 'Assigned Class'})`
                : 'Weekly 8-period master schedule matrix across Classes 1 to 10'}
            </p>
          </div>

          <button
            onClick={() => window.print()}
            className="btn btn-secondary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}
          >
            <Printer size={18} /> Print / Export PDF
          </button>
        </div>
      )}

      <div className="glass-card" style={{ padding: '1.25rem 1.75rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        {/* 1. Admin & Principal View Mode Switcher */}
        {isAdminOrPrincipal && (
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              onClick={() => setViewMode('class')}
              className={`btn ${viewMode === 'class' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <Calendar size={18} /> Class Schedule View
            </button>
            <button
              onClick={() => setViewMode('teacher')}
              className={`btn ${viewMode === 'teacher' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <Users size={18} /> Teacher Schedule View
            </button>
          </div>
        )}

        {/* 2. Student View: Locked badge to enrolled class only */}
        {isStudent && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(99, 102, 241, 0.12)', padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
            <BookOpen size={18} color="var(--color-primary)" />
            <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>
              Enrolled Class: <strong style={{ color: '#a5b4fc' }}>Class {userGrade}</strong>
            </span>
            <span className="badge badge-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem' }}>
              <Lock size={12} /> Student Access Locked
            </span>
          </div>
        )}

        {/* 3. Teacher View: Locked badge to own personal teaching schedule */}
        {isTeacher && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(6, 182, 212, 0.12)', padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(6, 182, 212, 0.25)', flexWrap: 'wrap' }}>
            <UserCheck size={18} color="var(--color-secondary)" />
            <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>
              Faculty Member: <strong style={{ color: '#67e8f9' }}>{user?.name}</strong> ({user?.subject || 'Subject'}) — <strong style={{ color: '#a5b4fc' }}>Class {normalizeSection(user?.gradeBand || '1-A')}</strong>
            </span>
            <span className="badge badge-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem' }}>
              <Lock size={12} /> Personal Schedule Locked
            </span>
          </div>
        )}

        {/* 4. Admin & Principal Selectors */}
        {isAdminOrPrincipal && viewMode === 'class' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Clock size={20} color="var(--color-primary)" />
            <span style={{ fontWeight: 600 }}>Select Grade Section:</span>
            <select
              className="form-select"
              style={{ maxWidth: '220px', fontWeight: 600 }}
              value={normalizeSection(classSection)}
              onChange={e => setClassSection(e.target.value)}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(g => (
                <option key={g} value={`${g}-A`}>
                  Class {g}-A
                </option>
              ))}
            </select>
          </div>
        )}

        {isAdminOrPrincipal && viewMode === 'teacher' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Users size={20} color="var(--color-secondary)" />
            <span style={{ fontWeight: 600 }}>Select Faculty Member:</span>
            <select className="form-select" style={{ maxWidth: '340px' }} value={selectedTeacherId} onChange={e => setSelectedTeacherId(e.target.value)}>
              {teachersList.map(t => {
                let name = t.name || 'Faculty';
                if (name.startsWith('Faculty Teacher ')) {
                  const num = name.replace('Faculty Teacher ', '').trim();
                  const map = {
                    '1': 'Dr. Aakash Sharma', '2': 'Deepika Nair', '3': 'Girish Menon',
                    '4': 'Radhika Iyer', '5': 'Vikramaditya Rao', '6': 'Dr. Sneha Kulkarni',
                    '7': 'Harish Chander', '8': 'Pooja Krishnan', '9': 'Gautam Singhania',
                    '10': 'Coach Rajesh Pillai', '11': 'Meenakshi Sundaram', '12': 'Naveen Venkatesh'
                  };
                  name = map[num] || `Prof. Educator ${num}`;
                }
                const cleanName = name.replace(/\s*\([^)]*\)/g, '').trim();
                const subject = t.subject ? ` — ${t.subject}` : '';
                const grade = t.gradeBand ? ` (Class ${t.gradeBand})` : '';
                return (
                  <option key={t.id} value={t.id}>
                    {cleanName}{subject}{grade}
                  </option>
                );
              })}
            </select>
          </div>
        )}

        {embedded && (
          <button
            onClick={() => window.print()}
            className="btn btn-secondary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.88rem' }}
          >
            <Printer size={16} /> Print / Export PDF
          </button>
        )}
      </div>

      <div className="glass-card" style={{ padding: '1.75rem' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '2.5rem' }}>
            <div className="spinner"></div>
          </div>
        ) : timetableSlots.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3.5rem 1.5rem' }}>
            <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.12)', marginBottom: '1.25rem' }}>
              <CalendarX size={44} color="#f87171" />
            </div>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem', color: '#fca5a5' }}>
              No Timetable Scheduled in Database
            </h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', maxWidth: '520px', margin: '0 auto 1.5rem auto' }}>
              {isStudent
                ? 'Your class timetable has not been generated or was recently reset by the School Administrator. Please check back later.'
                : isTeacher
                ? 'Your teaching schedule has not been generated or was recently reset by the School Administrator.'
                : 'The timetable schedule has not been generated or was recently reset by the School Administrator.'}
            </p>
            {role === 'ADMIN' && (
              <Link to="/timetable/generate" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <Cpu size={18} /> Go to Timetable Generator
              </Link>
            )}
          </div>
        ) : (
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th style={{ width: '130px' }}>Period / Day</th>
                  {days.map(d => <th key={d}>{d}</th>)}
                </tr>
              </thead>
              <tbody>
                {periods.map(period => (
                  <tr key={period}>
                    <td style={{ fontWeight: 700, background: 'rgba(15, 23, 42, 0.9)', color: '#93c5fd' }}>
                      Period {period}
                    </td>
                    {days.map(day => {
                      const slot = getSlotForPeriodAndDay(day, period);
                      return (
                        <td key={day + period}>
                          {slot ? (
                            <div style={{
                              padding: '0.6rem 0.75rem',
                              borderRadius: 'var(--radius-sm)',
                              background: 'rgba(99, 102, 241, 0.12)',
                              border: '1px solid rgba(99, 102, 241, 0.28)',
                              transition: 'all 0.2s ease'
                            }}>
                              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#a5b4fc', marginBottom: '2px' }}>
                                {slot.subject}
                              </div>
                              <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <span>{viewMode === 'teacher' || isTeacher ? (slot.classSection ? `Class ${slot.classSection}` : activeClassTitle) : (slot.teacher?.name || 'Faculty')}</span>
                              </div>
                              <span className="badge badge-primary" style={{ fontSize: '0.65rem', marginTop: '5px', display: 'inline-block', padding: '2px 6px' }}>
                                {slot.roomId || `ROOM-${(slot.classSection || activeClassTitle).replace('-', '')}`}
                              </span>
                            </div>
                          ) : (
                            <span style={{ color: 'var(--color-text-dim)', fontSize: '0.85rem' }}>Free Period</span>
                          )}
                        </td>
                      );
                    })}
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

export default TimetableGrid;
