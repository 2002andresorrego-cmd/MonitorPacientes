import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from './Navbar';

// Protege rutas: si no hay sesión, redirige al login.
// Si se indican roles, solo deja pasar a esos roles.
export default function ProtectedRoute({ children, roles }) {
  const { usuario } = useAuth();

  if (!usuario) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(usuario.rol)) return <Navigate to="/" replace />;

  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
