import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import attendanceService from '../../services/attendanceService';
import AttendanceOverrideModal from '../../components/forms/AttendanceOverrideModal';
import { CheckSquare, Save, CheckCircle2, Edit } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AttendanceMarking = () => {
  const { user } = useAuth();
  const [classSection, setClassSection] = useState(user?.gradeBand || '10-A');
  const [students, setStudents] = useState([]);
  const [attendanceMap, setAttendanceMap] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Override Modal state
  const [overrideModalOpen, setOverrideModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [overrideLoading, setOverrideLoading] = useState(false);

  useEffect(() => {
    const fetchClassStudents = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/users/students/class/${classSection}`);
        setStudents(response.data);
        
        const initial = {};
        response.data.forEach(s => { initial[s.id] = 'PRESENT'; });
        setAttendanceMap(initial);
      } catch (err) {
        console.error('Failed to load students:', err);
      } finally {
        setLoading(false);
      }
    };

    if (classSection) {
      fetchClassStudents();
    }
  }, [classSection]);

  const handleStatusChange = (studentId, status) => {
    setAttendanceMap(prev => ({ ...prev, [studentId]: status }));
  };

  const handleOpenOverrideModal = (student) => {
    setSelectedStudent(student);
    setOverrideModalOpen(true);
  };

  const handleSaveOverride = async (formData) => {
    setOverrideLoading(true);
    try {
      // Find existing attendance record or create single record override
      await attendanceService.overrideAttendance(selectedStudent.id, {
        status: formData.status,
        modificationReason: formData.modificationReason,
      });
      setSuccessMsg(`Attendance record for ${selectedStudent.name} modified successfully!`);
      setAttendanceMap(prev => ({ ...prev, [selectedStudent.id]: formData.status }));
      setOverrideModalOpen(false);
    } catch (err) {
      alert('Error overriding attendance: ' + (err.response?.data?.message || err.message));
    } finally {
      setOverrideLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg('');

    const records = Object.keys(attendanceMap).map(studentId => ({
      studentId: parseInt(studentId, 10),
      date: new Date().toISOString().split('T')[0],
      status: attendanceMap[studentId],
      capturedBy: 'MANUAL',
      recordedById: user?.id || null
    }));

    try {
      await attendanceService.markBulkAttendance(records);
      setSuccessMsg('Class attendance submitted successfully to database!');
    } catch (err) {
      alert('Error submitting attendance: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.85rem' }}>Daily Class Attendance Marking</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
          Mark present, absent, or late status for registered class section students
        </p>
      </div>

      {successMsg && (
        <div style={{ padding: '1rem', background: 'var(--color-success-bg)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: 'var(--radius-md)', color: '#6ee7b7', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckCircle2 size={20} /> {successMsg}
        </div>
      )}

      <div className="glass-card" style={{ padding: '1.75rem', marginBottom: '1.5rem' }}>
        <div className="form-group" style={{ maxWidth: '300px', marginBottom: 0 }}>
          <label className="form-label">Select Grade Class Section</label>
          <select className="form-select" value={classSection} onChange={e => setClassSection(e.target.value)}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(g => (
              <option key={g} value={`${g}-A`}>Grade {g}-A</option>
            ))}
          </select>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '1.75rem' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
            <div className="spinner"></div>
          </div>
        ) : students.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
            No enrolled students found for class section {classSection}.
          </div>
        ) : (
          <>
            <div className="table-container" style={{ marginBottom: '1.5rem' }}>
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Admission No</th>
                    <th>Email</th>
                    <th>Attendance Status</th>
                    <th>Override</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id}>
                      <td style={{ fontWeight: 600 }}>{student.name}</td>
                      <td>{student.admissionOrEmployeeNo || 'STU-101'}</td>
                      <td>{student.email}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          {['PRESENT', 'ABSENT', 'LATE', 'EXCUSED'].map((status) => (
                            <button
                              key={status}
                              type="button"
                              onClick={() => handleStatusChange(student.id, status)}
                              className={`btn ${attendanceMap[student.id] === status ? 'btn-primary' : 'btn-secondary'}`}
                              style={{ padding: '0.35rem 0.75rem', fontSize: '0.775rem' }}
                            >
                              {status}
                            </button>
                          ))}
                        </div>
                      </td>
                      <td>
                        {['CLASS_TEACHER', 'ADMIN', 'PRINCIPAL'].includes(user?.role) ? (
                          <button
                            type="button"
                            onClick={() => handleOpenOverrideModal(student)}
                            className="btn btn-secondary"
                            style={{ padding: '0.35rem 0.75rem', fontSize: '0.775rem' }}
                            title="Override Attendance with Reason"
                          >
                            <Edit size={14} /> Reason Override
                          </button>
                        ) : (
                          <span className="badge badge-secondary" style={{ fontSize: '0.7rem', opacity: 0.65 }}>
                            Class Teacher Only
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button type="submit" className="btn btn-primary">
              <Save size={18} /> Save & Submit Attendance
            </button>
          </>
        )}
      </form>

      {selectedStudent && (
        <AttendanceOverrideModal
          isOpen={overrideModalOpen}
          onClose={() => setOverrideModalOpen(false)}
          onSubmit={handleSaveOverride}
          studentName={selectedStudent.name}
          currentStatus={attendanceMap[selectedStudent.id]}
          loading={overrideLoading}
        />
      )}
    </div>
  );
};

export default AttendanceMarking;
