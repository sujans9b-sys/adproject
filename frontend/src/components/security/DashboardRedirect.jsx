import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const DashboardRedirect = () => {
  const { role } = useAuth();

  switch (role) {
    case 'ADMIN':
    case 'PRINCIPAL':
      return <Navigate to="/admin/dashboard" replace />;
    case 'TEACHER':
    case 'CLASS_TEACHER':
      return <Navigate to="/teacher/dashboard" replace />;
    case 'PARENT':
      return <Navigate to="/parent/portal" replace />;
    case 'STUDENT':
    default:
      return <Navigate to="/student/dashboard" replace />;
  }
};

export default DashboardRedirect;
