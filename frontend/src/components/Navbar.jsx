import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  function salir() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="navbar">
      <div className="marca">🩺 Monitoreo Remoto de Pacientes</div>
      <div className="derecha">
        <span>{usuario?.nombre}</span>
        <span className="rol-badge">{usuario?.rol}</span>
        <button className="btn btn-sec btn-chico" onClick={salir}>Salir</button>
      </div>
    </nav>
  );
}
