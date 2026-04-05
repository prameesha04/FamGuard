import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  if (!isLoggedIn) {
    // If not logged in, bounce to the login page immediately
    return <Navigate to="/login" replace />;
  }

  // If logged in, allow the user to see the internal page
  return children;
};

export default ProtectedRoute;
