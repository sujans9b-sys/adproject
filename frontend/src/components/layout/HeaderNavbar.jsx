import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  LogOut, 
  User, 
  Bell, 
  Shield, 
  Check, 
  X, 
  AlertTriangle, 
  Info, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ROLE_NOTIFICATIONS = {
  ADMIN: [
    {
      id: 1,
      title: 'Below-75% Attendance Shortage Alert',
      message: '8 enrolled students in Classes 4-A and 9-A breached the statutory 75% attendance threshold. Formal warning letters ready.',
      type: 'warning',
      time: '10m ago',
      read: false,
      link: '/attendance/report'
    },
    {
      id: 2,
      title: 'New Faculty Leave Application',
      message: 'Anitha (English Teacher) submitted a Casual Leave request for Sep 4-5 requiring Principal review.',
      type: 'info',
      time: '35m ago',
      read: false,
      link: '/leave/approvals'
    },
    {
      id: 3,
      title: 'Biometric Terminal Synchronised',
      message: 'Terminal MAIN-GATE-BIO-01 completed real-time sync of 164 student check-in packets (Battery: 99%).',
      type: 'success',
      time: '1h ago',
      read: false,
      link: '/devices/monitor'
    },
    {
      id: 4,
      title: 'UDISE / DISE Annual Census Ready',
      message: 'Ministry of Education annual survey MIS data export package generated in XML & PDF format.',
      type: 'info',
      time: '3h ago',
      read: true,
      link: '/reports/mis'
    }
  ],
  PRINCIPAL: [
    {
      id: 1,
      title: 'Leave Approvals Queue (4 Pending)',
      message: '4 faculty leave applications pending review with automatic substitute recommendations available.',
      type: 'warning',
      time: '15m ago',
      read: false,
      link: '/leave/approvals'
    },
    {
      id: 2,
      title: 'Institutional Attendance Report',
      message: 'Daily attendance rate recorded at 94.6% across 10 grade sections with 0 teacher timetable conflicts.',
      type: 'success',
      time: '1h ago',
      read: false,
      link: '/admin/dashboard'
    },
    {
      id: 3,
      title: 'Statutory RTE Act Compliance',
      message: 'Student-Teacher ratio verified at 1:1, strictly meeting RTE Act minimum national criteria.',
      type: 'info',
      time: '2h ago',
      read: true,
      link: '/reports/mis'
    }
  ],
  TEACHER: [
    {
      id: 1,
      title: 'Substitute Class Assigned',
      message: 'Assigned substitute teaching duty for Class 4-A (Period 3 - Science) on Sep 4 during Anitha’s leave.',
      type: 'warning',
      time: '25m ago',
      read: false,
      link: '/timetable/view'
    },
    {
      id: 2,
      title: 'Daily Attendance Marked',
      message: 'Morning class attendance logged and synced with central attendance database.',
      type: 'success',
      time: '1h ago',
      read: false,
      link: '/attendance/mark'
    },
    {
      id: 3,
      title: 'Parent Inquiry Received',
      message: 'Aarav Kumar’s parent submitted an inquiry regarding term project submission guidelines.',
      type: 'info',
      time: '2h ago',
      read: true,
      link: '/teacher/dashboard'
    }
  ],
  CLASS_TEACHER: [
    {
      id: 1,
      title: 'Class Attendance Override Notice',
      message: 'Override access active for Class Section. Ensure mandatory justification reasons are documented for all changes.',
      type: 'info',
      time: '20m ago',
      read: false,
      link: '/attendance/mark'
    },
    {
      id: 2,
      title: 'Parent Meeting Scheduled',
      message: 'Parent-Teacher Meeting (PTM) consultation slot booked for Friday at 3:30 PM.',
      type: 'success',
      time: '1h ago',
      read: false,
      link: '/teacher/dashboard'
    }
  ],
  PARENT: [
    {
      id: 1,
      title: 'Biometric Gate Check-in Verified',
      message: 'Your child checked in safely at School Main Gate Biometric Terminal at 08:24 AM.',
      type: 'success',
      time: '12m ago',
      read: false,
      link: '/parent/portal'
    },
    {
      id: 2,
      title: 'School Academic Circular',
      message: 'Mid-Term Examination schedule & revision guidelines published for Class 10-A.',
      type: 'info',
      time: '2h ago',
      read: false,
      link: '/parent/portal'
    },
    {
      id: 3,
      title: 'PTM Consultation Booking Confirmed',
      message: 'Your meeting with the Class Teacher is confirmed for Friday at 03:30 PM.',
      type: 'info',
      time: '1d ago',
      read: true,
      link: '/parent/portal'
    }
  ],
  STUDENT: [
    {
      id: 1,
      title: 'Biometric Check-in Recorded',
      message: 'RFID & Biometric attendance recorded successfully today at 08:24 AM.',
      type: 'success',
      time: '20m ago',
      read: false,
      link: '/student/dashboard'
    },
    {
      id: 2,
      title: 'Timetable Schedule Active',
      message: '8-period weekly schedule active for your grade section with 0 room conflicts.',
      type: 'info',
      time: '2h ago',
      read: false,
      link: '/timetable/view'
    },
    {
      id: 3,
      title: 'Attendance Standing: 95.4%',
      message: 'Your current attendance is well above the statutory 75% CBSE requirement.',
      type: 'success',
      time: '1d ago',
      read: true,
      link: '/student/dashboard'
    }
  ]
};

const HeaderNavbar = () => {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const list = ROLE_NOTIFICATIONS[role] || ROLE_NOTIFICATIONS.STUDENT;
    setNotifications(list);
  }, [role]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setNotificationsOpen(false);
      }
    };
    if (notificationsOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [notificationsOpen]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleDismiss = (id, e) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleNotificationClick = (item) => {
    setNotifications(prev => prev.map(n => n.id === item.id ? { ...n, read: true } : n));
    setNotificationsOpen(false);
    if (item.link) {
      navigate(item.link);
    }
  };

  const getRoleBadgeClass = () => {
    switch (role) {
      case 'ADMIN':
        return 'badge-danger';
      case 'PRINCIPAL':
        return 'badge-warning';
      case 'TEACHER':
      case 'CLASS_TEACHER':
        return 'badge-primary';
      default:
        return 'badge-success';
    }
  };

  return (
    <header style={{
      height: '70px',
      width: '100%',
      boxSizing: 'border-box',
      background: 'var(--glass-bg)',
      backdropFilter: 'blur(12px)',
      borderBottom: 'var(--glass-border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 2rem',
      position: 'sticky',
      top: 0,
      zIndex: 40
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <img
          src="/school_logo.jpg"
          alt="School Emblem Logo"
          style={{
            height: '52px',
            width: 'auto',
            objectFit: 'contain',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.35)',
            border: '1px solid rgba(255, 255, 255, 0.15)'
          }}
        />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', letterSpacing: '0.02em', lineHeight: 1.2 }}>
            Smart School International Academy
          </span>
          <span style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            Affiliated to CBSE • UDISE 9982
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', position: 'relative' }} ref={dropdownRef}>
        {/* INTERACTIVE NOTIFICATION BELL BUTTON */}
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => setNotificationsOpen(prev => !prev)}
            className="btn btn-secondary"
            title="View Notifications"
            style={{
              padding: '0.55rem',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              cursor: 'pointer',
              background: notificationsOpen ? 'rgba(99, 102, 241, 0.25)' : 'rgba(255, 255, 255, 0.05)',
              border: notificationsOpen ? '1px solid var(--color-primary)' : 'var(--glass-border)',
              transition: 'all var(--transition-fast)'
            }}
          >
            <Bell size={19} color={unreadCount > 0 ? '#ffffff' : 'var(--color-text-muted)'} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-3px',
                right: '-3px',
                background: '#ef4444',
                color: '#ffffff',
                fontSize: '0.68rem',
                fontWeight: 700,
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 8px rgba(239, 68, 68, 0.8)',
                border: '2px solid var(--color-bg-main)',
                animation: 'pulse 2s infinite'
              }}>
                {unreadCount}
              </span>
            )}
          </button>

          {/* NOTIFICATIONS DROPDOWN MODAL */}
          {notificationsOpen && (
            <div
              className="glass-card animate-fade-in"
              style={{
                position: 'absolute',
                top: 'calc(100% + 12px)',
                right: 0,
                width: '380px',
                maxWidth: '90vw',
                maxHeight: '480px',
                overflowY: 'auto',
                padding: '1.25rem',
                backgroundColor: '#1e293b',
                boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.7)',
                border: '1px solid rgba(99, 102, 241, 0.35)',
                zIndex: 999999,
                borderRadius: 'var(--radius-lg)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: 'var(--glass-border)', paddingBottom: '0.75rem', marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Bell size={18} color="var(--color-primary)" />
                  <h4 style={{ margin: 0, fontSize: '1rem', color: '#ffffff' }}>
                    Notifications
                  </h4>
                  {unreadCount > 0 && (
                    <span className="badge badge-danger" style={{ fontSize: '0.7rem' }}>
                      {unreadCount} New
                    </span>
                  )}
                </div>

                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllRead}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#a5b4fc',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <Check size={12} /> Mark all read
                  </button>
                )}
              </div>

              {notifications.length === 0 ? (
                <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                  <CheckCircle2 size={36} color="var(--color-success)" style={{ margin: '0 auto 0.5rem' }} />
                  <p style={{ margin: 0, fontSize: '0.9rem' }}>All caught up! No active notifications.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => handleNotificationClick(n)}
                      style={{
                        padding: '0.85rem',
                        borderRadius: 'var(--radius-md)',
                        background: n.read ? 'rgba(255, 255, 255, 0.02)' : 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(79, 70, 229, 0.08) 100%)',
                        border: n.read ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid rgba(99, 102, 241, 0.3)',
                        cursor: 'pointer',
                        transition: 'all var(--transition-fast)',
                        position: 'relative'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.35rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                          {n.type === 'warning' ? (
                            <AlertTriangle size={15} color="#f87171" style={{ flexShrink: 0 }} />
                          ) : n.type === 'success' ? (
                            <CheckCircle2 size={15} color="#34d399" style={{ flexShrink: 0 }} />
                          ) : (
                            <Info size={15} color="#60a5fa" style={{ flexShrink: 0 }} />
                          )}
                          <strong style={{ fontSize: '0.875rem', color: n.read ? 'var(--color-text-dim)' : '#ffffff', lineHeight: 1.2 }}>
                            {n.title}
                          </strong>
                        </div>

                        <button
                          onClick={(e) => handleDismiss(n.id, e)}
                          title="Dismiss"
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--color-text-muted)',
                            cursor: 'pointer',
                            padding: '2px',
                            display: 'flex',
                            alignItems: 'center'
                          }}
                        >
                          <X size={13} />
                        </button>
                      </div>

                      <p style={{ margin: '0 0 0.4rem 0', fontSize: '0.8rem', color: 'var(--color-text-muted)', lineHeight: '1.4' }}>
                        {n.message}
                      </p>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--color-text-dim)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Clock size={11} /> {n.time}
                        </span>
                        {n.link && (
                          <span style={{ color: '#a5b4fc', display: 'flex', alignItems: 'center', gap: '0.15rem', fontWeight: 600 }}>
                            View <ChevronRight size={11} />
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* USER ROLE BADGE CARD */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '0.35rem 0.85rem',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: 'var(--radius-full)',
          border: 'var(--glass-border)'
        }}>
          <div style={{
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            background: 'var(--color-primary-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-primary)'
          }}>
            <User size={18} />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{user?.name || 'User'}</span>
            <span className={`badge ${getRoleBadgeClass()}`} style={{ fontSize: '0.65rem', marginTop: '2px' }}>
              <Shield size={10} /> {role}
            </span>
          </div>
        </div>

        {/* LOGOUT BUTTON */}
        <button 
          onClick={logout} 
          className="btn btn-secondary"
          title="Sign Out"
          style={{ padding: '0.5rem 0.85rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </header>
  );
};

export default HeaderNavbar;
