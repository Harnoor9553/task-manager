import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// Wraps a route element. Redirects to /login if the user isn't authenticated.
// Waits for `loading` to resolve first, so we don't redirect a logged-in user
// just because localStorage hasn't been checked yet on initial page load.
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="page-loader">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;