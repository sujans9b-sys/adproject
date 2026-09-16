import React, { useState } from 'react';
import { 
  BookOpen, 
  UserCheck, 
  HeartHandshake, 
  ShieldCheck, 
  Cpu, 
  CheckCircle2, 
  Clock, 
  FileText, 
  Calendar, 
  Fingerprint, 
  Award, 
  ExternalLink,
  Download,
  Printer
} from 'lucide-react';

const GUIDES = [
  {
    id: 'teacher',
    title: '1. Teacher Timetable & Attendance Management Guide',
    icon: UserCheck,
    audience: 'Teachers & Class Teachers',
    sections: [
      {
        heading: 'Daily Attendance Marking',
        content: 'Subject and Class Teachers can navigate to "Mark Attendance" to submit class attendance. By default, students are set to Present. Toggle Absent or Late for relevant roll numbers and click "Submit Attendance".'
      },
      {
        heading: 'Class Teacher Attendance Override & Mandatory Audit Reason',
        content: 'Per SRS Section 2.5, Class Teachers have the authority to override an attendance record (e.g. from Absent to Present/Excused). Overrides strictly require selecting an authorized reason (Medical Justification, Biometric Device Glitch, School On-Duty Representation) which is permanently logged in the audit trail.'
      },
      {
        heading: 'Faculty Leave Application & Free-Period Coverage',
        content: 'Teachers can apply for Casual Leave (CL), Sick Leave (SL), Privilege Leave (PL), or On-Duty (OD). Upon submission, the Principal review queue automatically suggests available teachers with free periods during your scheduled class hours.'
      }
    ]
  },
  {
    id: 'parent',
    title: '2. Parent Mobile App Setup & Notification Configuration Guide',
    icon: HeartHandshake,
    audience: 'Parents & Guardians',
    sections: [
      {
        heading: 'Signing in to Parent Portal',
        content: 'Parents log in using their registered email (e.g., parent.aarav01@school.com) and password. Student data privacy is strictly enforced: parents only see their own children.'
      },
      {
        heading: 'Multi-Child Sibling Switcher',
        content: 'Parents with multiple enrolled children can switch between siblings with a single click in the top bar to inspect individual attendance records, teachers, and progress.'
      },
      {
        heading: 'Real-Time Biometric Gate Check-in & Absence Alerts',
        content: 'When your child taps their RFID card or scans their biometric at the school main gate, the check-in time is reflected on your dashboard. Unexcused absences trigger immediate SMS alerts.'
      },
      {
        heading: 'Booking Parent-Teacher Meetings (PTM)',
        content: 'Select an available 15-minute consultation slot with your child’s Class Teacher (In-Person or Virtual Google Meet) with instant confirmation.'
      }
    ]
  },
  {
    id: 'admin',
    title: '3. Administrator MIS Reporting & School Configuration Guide',
    icon: ShieldCheck,
    audience: 'School Administrators & Principals',
    sections: [
      {
        heading: 'Constraint-Based Automated Timetable Generation',
        content: 'Automate weekly schedule generation across Classes 1 to 10. The constraint solver guarantees 0 teacher clashes, max 6 periods/day, and equitable subject workload distribution.'
      },
      {
        heading: 'DISE / UDISE Statutory Report Submissions',
        content: 'Generate government-prescribed educational census reports in Plain Text (.txt), Official PDF (.pdf), or XML format with verified student-teacher ratios and RTE Act compliance metrics.'
      },
      {
        heading: 'Statutory 75% Attendance Shortage Audit',
        content: 'Identify students at risk of falling below the statutory 75% attendance threshold. Dispatch formal warning letters, send parent intimations, and export compliance audits.'
      }
    ]
  },
  {
    id: 'hardware',
    title: '4. Biometric Device Installation & SDK Integration Guide',
    icon: Cpu,
    audience: 'System Integrators & Hardware Technicians',
    sections: [
      {
        heading: 'Terminal Deployment (MAIN-GATE-BIO-01)',
        content: 'Place the central biometric scanner at the School Main Entrance Gate. The terminal supports Fingerprint, RFID Card, and Facial Verification for all students and staff.'
      },
      {
        heading: 'Offline Buffer Synchronization',
        content: 'In the event of network interruption, the biometric terminal buffers up to 10,000 attendance logs locally and synchronizes automatically with POST /api/devices/{id}/sync upon connection restoration.'
      }
    ]
  }
];

const SystemDocumentation = () => {
  const [selectedGuideId, setSelectedGuideId] = useState('teacher');
  const currentGuide = GUIDES.find(g => g.id === selectedGuideId) || GUIDES[0];

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.85rem', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <BookOpen size={28} color="var(--color-primary)" />
            System Documentation & User Guides (SRS 2.6)
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
            Comprehensive operational guides for Teachers, Parents, Administrators, and Hardware Technicians
          </p>
        </div>

        <button 
          onClick={() => window.print()} 
          className="btn btn-secondary" 
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <Printer size={16} /> Print / Save Guide as PDF
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {GUIDES.map((guide) => {
          const Icon = guide.icon;
          const isSelected = selectedGuideId === guide.id;

          return (
            <div
              key={guide.id}
              onClick={() => setSelectedGuideId(guide.id)}
              className="glass-card"
              style={{
                padding: '1.25rem',
                cursor: 'pointer',
                border: isSelected ? '1px solid var(--color-primary)' : 'var(--glass-border)',
                background: isSelected ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(79, 70, 229, 0.1) 100%)' : 'var(--color-bg-surface)',
                transition: 'all var(--transition-fast)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <Icon size={22} color={isSelected ? 'var(--color-primary)' : 'var(--color-text-muted)'} />
                <h4 style={{ margin: 0, fontSize: '0.95rem', color: isSelected ? '#ffffff' : 'var(--color-text-dim)' }}>
                  {guide.title.split('.')[1]}
                </h4>
              </div>
              <span className="badge badge-secondary" style={{ fontSize: '0.72rem' }}>
                {guide.audience}
              </span>
            </div>
          );
        })}
      </div>

      <div className="glass-card" style={{ padding: '2rem' }}>
        <div style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', color: '#ffffff', margin: 0 }}>
              {currentGuide.title}
            </h2>
            <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
              Target Role: <strong>{currentGuide.audience}</strong> • Compliance: <strong>IEEE Std 830 / RTE Act</strong>
            </span>
          </div>
          <span className="badge badge-success">Official Standard Guide</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {currentGuide.sections.map((sec, idx) => (
            <div key={idx} style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '1.25rem 1.5rem', borderRadius: 'var(--radius-md)', border: 'var(--glass-border)' }}>
              <h3 style={{ fontSize: '1.1rem', color: '#a5b4fc', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={18} color="var(--color-primary)" />
                {sec.heading}
              </h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.925rem', lineHeight: '1.6', margin: 0 }}>
                {sec.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SystemDocumentation;
