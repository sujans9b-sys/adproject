import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Security Components
import ProtectedRoute from '../components/security/ProtectedRoute';
import RoleBasedRoute from '../components/security/RoleBasedRoute';
import DashboardRedirect from '../components/security/DashboardRedirect';

// App Layout Wrapper
import AppLayout from '../components/layout/AppLayout';

// Auth & Public Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import Unauthorized from '../pages/auth/Unauthorized';
import NotFound from '../pages/auth/NotFound';

// Admin / Principal Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import TimetableGenerator from '../pages/admin/TimetableGenerator';
import LeaveApprovalScreen from '../pages/admin/LeaveApprovalScreen';
import BiometricMonitor from '../pages/admin/BiometricMonitor';
import MisReports from '../pages/admin/MisReports';
import HolidayCalendar from '../pages/admin/HolidayCalendar';
import AttendanceReport from '../pages/student/AttendanceReport';

// Teacher / Class Teacher Pages
import TeacherDashboard from '../pages/teacher/TeacherDashboard';
import AttendanceMarking from '../pages/teacher/AttendanceMarking';
import LeaveApply from '../pages/teacher/LeaveApply';

// Student / Parent Pages
import StudentDashboard from '../pages/student/StudentDashboard';
import TimetableGrid from '../pages/student/TimetableGrid';
import ParentPortal from '../pages/parent/ParentPortal';
import SystemDocumentation from '../pages/docs/SystemDocumentation';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Default Root Redirects */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/home" element={<Navigate to="/login" replace />} />

      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Protected Authenticated Routes (Wrapped in AppLayout) */}
      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        {/* Universal Dashboard Alias (Appendix I) */}
        <Route path="/dashboard" element={<DashboardRedirect />} />
        <Route path="/timetable" element={<Navigate to="/timetable/view" replace />} />
        <Route path="/attendance" element={<Navigate to="/attendance/mark" replace />} />

        {/* Admin & Principal Protected Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <RoleBasedRoute allowedRoles={['ADMIN', 'PRINCIPAL']}>
              <AdminDashboard />
            </RoleBasedRoute>
          }
        />
        <Route
          path="/timetable/generate"
          element={
            <RoleBasedRoute allowedRoles={['ADMIN', 'PRINCIPAL']}>
              <TimetableGenerator />
            </RoleBasedRoute>
          }
        />
        <Route
          path="/leave/approvals"
          element={
            <RoleBasedRoute allowedRoles={['ADMIN', 'PRINCIPAL']}>
              <LeaveApprovalScreen />
            </RoleBasedRoute>
          }
        />
        <Route
          path="/devices/monitor"
          element={
            <RoleBasedRoute allowedRoles={['ADMIN', 'PRINCIPAL']}>
              <BiometricMonitor />
            </RoleBasedRoute>
          }
        />
        <Route
          path="/reports/mis"
          element={
            <RoleBasedRoute allowedRoles={['ADMIN', 'PRINCIPAL']}>
              <MisReports />
            </RoleBasedRoute>
          }
        />
        <Route
          path="/attendance/report"
          element={
            <RoleBasedRoute allowedRoles={['ADMIN', 'PRINCIPAL']}>
              <AttendanceReport />
            </RoleBasedRoute>
          }
        />
        <Route
          path="/calendar/holidays"
          element={
            <RoleBasedRoute allowedRoles={['ADMIN', 'PRINCIPAL', 'TEACHER', 'CLASS_TEACHER', 'STUDENT', 'PARENT']}>
              <HolidayCalendar />
            </RoleBasedRoute>
          }
        />

        {/* Teacher & Class Teacher Protected Routes */}
        <Route
          path="/teacher/dashboard"
          element={
            <RoleBasedRoute allowedRoles={['TEACHER', 'CLASS_TEACHER', 'ADMIN', 'PRINCIPAL']}>
              <TeacherDashboard />
            </RoleBasedRoute>
          }
        />
        <Route
          path="/attendance/mark"
          element={
            <RoleBasedRoute allowedRoles={['TEACHER', 'CLASS_TEACHER', 'ADMIN', 'PRINCIPAL']}>
              <AttendanceMarking />
            </RoleBasedRoute>
          }
        />
        <Route
          path="/leave/apply"
          element={
            <RoleBasedRoute allowedRoles={['TEACHER', 'CLASS_TEACHER', 'ADMIN', 'PRINCIPAL']}>
              <LeaveApply />
            </RoleBasedRoute>
          }
        />

        {/* Student Protected Routes */}
        <Route
          path="/student/dashboard"
          element={
            <RoleBasedRoute allowedRoles={['STUDENT', 'ADMIN', 'PRINCIPAL']}>
              <StudentDashboard />
            </RoleBasedRoute>
          }
        />
        <Route
          path="/timetable/view"
          element={
            <RoleBasedRoute allowedRoles={['STUDENT', 'PARENT', 'TEACHER', 'CLASS_TEACHER', 'ADMIN', 'PRINCIPAL']}>
              <TimetableGrid />
            </RoleBasedRoute>
          }
        />

        {/* Parent Portal Protected Routes */}
        <Route
          path="/parent/portal"
          element={
            <RoleBasedRoute allowedRoles={['PARENT', 'ADMIN']}>
              <ParentPortal />
            </RoleBasedRoute>
          }
        />
        <Route
          path="/parent/dashboard"
          element={
            <RoleBasedRoute allowedRoles={['PARENT', 'ADMIN']}>
              <ParentPortal />
            </RoleBasedRoute>
          }
        />

        {/* System Documentation & User Guides (SRS 2.6) */}
        <Route
          path="/docs/guides"
          element={
            <RoleBasedRoute allowedRoles={['ADMIN', 'PRINCIPAL', 'TEACHER', 'CLASS_TEACHER', 'STUDENT', 'PARENT']}>
              <SystemDocumentation />
            </RoleBasedRoute>
          }
        />
      </Route>

      {/* Catch-all 404 Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
