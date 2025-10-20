import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAppSelector } from '../hooks';
import Unauthorized from './Unauthorized';

interface ProtectedRouteProps {
  children: React.ReactNode;
  showUnauthorizedPage?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  showUnauthorizedPage = false 
}) => {
  const { isAuthenticated } = useAppSelector(state => state.auth);
  const location = useLocation();

  if (!isAuthenticated) {
    if (showUnauthorizedPage) {
      return <Unauthorized />;
    }
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
