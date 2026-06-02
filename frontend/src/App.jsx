import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Registro from './pages/Registro';
import DashboardPaciente from './pages/DashboardPaciente';
import RegistrarSignos from './pages/RegistrarSignos';
import MiHistorial from './pages/MiHistorial';
import DashboardProfesional from './pages/DashboardProfesional';
import PacienteDetalle from './pages/PacienteDetalle';
import DashboardAdmin from './pages/DashboardAdmin';

// Envía al usuario a su panel según el rol cuando entra a la raíz "/"
function Inicio() {
  const { usuario } = useAuth();
  if (!usuario) return <Navigate to="/login" replace />;
  if (usuario.rol === 'paciente') return <Navigate to="/paciente" replace />;
  if (usuario.rol === 'profesional') return <Navigate to="/profesional" replace />;
  return <Navigate to="/admin" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />

          {/* Paciente */}
          <Route path="/paciente" element={<ProtectedRoute roles={['paciente']}><DashboardPaciente /></ProtectedRoute>} />
          <Route path="/paciente/registrar" element={<ProtectedRoute roles={['paciente']}><RegistrarSignos /></ProtectedRoute>} />
          <Route path="/paciente/historial" element={<ProtectedRoute roles={['paciente']}><MiHistorial /></ProtectedRoute>} />

          {/* Profesional */}
          <Route path="/profesional" element={<ProtectedRoute roles={['profesional']}><DashboardProfesional /></ProtectedRoute>} />
          <Route path="/profesional/paciente/:id" element={<ProtectedRoute roles={['profesional']}><PacienteDetalle /></ProtectedRoute>} />

          {/* Administrador */}
          <Route path="/admin" element={<ProtectedRoute roles={['administrador']}><DashboardAdmin /></ProtectedRoute>} />

          <Route path="/" element={<Inicio />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
