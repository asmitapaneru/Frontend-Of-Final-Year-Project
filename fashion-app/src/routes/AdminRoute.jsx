// src/routes/AdminRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';

const AdminRoute = ({ children }) => {
  const { isAdmin } = useAdminAuth();
  return isAdmin ? children : <Navigate to="/admin/login" />;
};

export default AdminRoute;
