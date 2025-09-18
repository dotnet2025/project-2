import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const ProtectedRoute = () => {
  const isAuth = useAuth();

  // While the hook is checking for the token, we can show a loader
  // For now, we'll just rely on the initial state.
  // A more robust solution would handle the loading state.

  return isAuth ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
