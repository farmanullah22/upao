import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { token, loading } = useAuth();

  if (loading) return <div>Loading...</div>; // optional: show spinner while restoring auth

  if (!token) return <Navigate to="/login" replace />;

  return children;
}