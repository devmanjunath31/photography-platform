import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ element: Component }) => {
console.log("1")
  const token = localStorage.getItem('token');
  console.log("token", token)
  return token ? <Component /> : <Navigate to="/auth/login" />;
};

export default ProtectedRoute;
