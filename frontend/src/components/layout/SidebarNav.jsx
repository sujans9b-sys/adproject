import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Calendar, 
  CheckSquare, 
  UserCheck, 
  Clock, 
  Cpu, 
  FileText, 
  CalendarDays,
  ShieldAlert,
  HeartHandshake,
  BookOpen
} from 'lucide-react';

const SidebarNav = () => {
  const { role } = useAuth();

  const getNavLinks = () => {
    switch (role) {
      case 'ADMIN':
        return [
          { to: '/admin/dashboard', label: 'Admin Dashboard', icon: LayoutDashboard },
          { to: '/timetable/view', label: 'Master Timetables', icon: Calendar },
          { to: '/timetable/generate', label: 'Timetable Generator', icon: Clock },
          { to: '/leave/approvals', label: 'Leave Approvals', icon: UserCheck },
          { to: '/devices/monitor', label: 'Biometric Monitor', icon: Cpu },
          { to: '/reports/mis', label: 'MIS Compliance', icon: FileText },
          { to: '/calendar/holidays', label: 'Holiday Calendar', icon: CalendarDays },
          { to: '/attendance/mark', label: 'Mark Attendance', icon: CheckSquare },
          { to: '/attendance/report', label: 'Shortage Audit', icon: ShieldAlert },
          { to: '/parent/portal', label: 'Parent Portal Hub', icon: HeartHandshake },
          { to: '/docs/guides', label: 'System Guides', icon: BookOpen },
        ];

      case 'PRINCIPAL':
        return [
          { to: '/admin/dashboard', label: 'Principal Dashboard', icon: LayoutDashboard },
          { to: '/timetable/view', label: 'Master Timetables', icon: Clock },
          { to: '/leave/approvals', label: 'Leave Approvals', icon: UserCheck },
          { to: '/devices/monitor', label: 'Biometric Monitor', icon: Cpu },
          { to: '/reports/mis', label: 'MIS Compliance', icon: FileText },
          { to: '/calendar/holidays', label: 'Holiday Calendar', icon: CalendarDays },
          { to: '/attendance/report', label: 'Shortage Audit', icon: ShieldAlert },
          { to: '/docs/guides', label: 'System Guides', icon: BookOpen },
        ];

      case 'TEACHER':
      case 'CLASS_TEACHER':
        return [
          { to: '/teacher/dashboard', label: 'Teacher Dashboard', icon: LayoutDashboard },
          { to: '/attendance/mark', label: 'Mark Attendance', icon: CheckSquare },
          { to: '/leave/apply', label: 'Apply Leave', icon: Calendar },
          { to: '/timetable/view', label: 'Class Timetable', icon: Clock },
          { to: '/calendar/holidays', label: 'Holiday Calendar', icon: CalendarDays },
          { to: '/docs/guides', label: 'System Guides', icon: BookOpen },
        ];

      case 'PARENT':
        return [
          { to: '/parent/portal', label: 'Parent Portal', icon: HeartHandshake },
          { to: '/timetable/view', label: 'Child Timetable', icon: Calendar },
          { to: '/calendar/holidays', label: 'Academic Calendar', icon: CalendarDays },
          { to: '/docs/guides', label: 'Parent Guides', icon: BookOpen },
        ];

      case 'STUDENT':
      default:
        return [
          { to: '/student/dashboard', label: 'Student Dashboard', icon: LayoutDashboard },
          { to: '/timetable/view', label: 'Class Timetable', icon: Calendar },
          { to: '/calendar/holidays', label: 'Academic Calendar', icon: CalendarDays },
          { to: '/docs/guides', label: 'User Guides', icon: BookOpen },
        ];
    }
  };

  const navItems = getNavLinks();

  return (
    <aside style={{
      width: '260px',
      flexShrink: 0,
      height: '100vh',
      position: 'sticky',
      top: 0,
      background: 'var(--color-bg-surface)',
      borderRight: 'var(--glass-border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '1.5rem 1rem',
      boxSizing: 'border-box',
      overflowY: 'auto'
    }}>
      <div style={{ padding: '0 0.75rem 1.25rem 0.75rem', borderBottom: 'var(--glass-border)', marginBottom: '1.25rem' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Navigation Menu
        </span>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: isActive ? '#ffffff' : 'var(--color-text-muted)',
                background: isActive ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.25) 0%, rgba(79, 70, 229, 0.15) 100%)' : 'transparent',
                border: isActive ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid transparent',
                transition: 'all var(--transition-fast)'
              })}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default SidebarNav;
