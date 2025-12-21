// PrivateRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoute = () => {
  const adminString = localStorage.getItem("admin");
  let admin = null;

  try {
    admin = adminString ? JSON.parse(adminString) : null;
  } catch {
    admin = null;
  }

  return admin ? <Outlet context={{ admin }} /> : <Navigate to="/admin/auth/login" />;
}

export default PrivateRoute;
