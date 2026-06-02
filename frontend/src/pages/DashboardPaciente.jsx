import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function DashboardPaciente() {
  const { usuario } = useAuth();
  return (
    <div className="contenedor">
      <h1 className="titulo-pagina">Hola, {usuario.nombre} 👋</h1>
      <p className="subtitulo">Este es tu panel de monitoreo personal.</p>

      <div className="grid">
        <div className="card">
          <h3>Registrar signos vitales</h3>
          <p className="subtitulo">Ingresa tus mediciones del día (HU003).</p>
          <Link to="/paciente/registrar"><button className="btn btn-chico">+ Nuevo registro</button></Link>
        </div>
        <div className="card">
          <h3>Mi historial</h3>
          <p className="subtitulo">Revisa todos tus registros anteriores (HU012).</p>
          <Link to="/paciente/historial"><button className="btn btn-sec btn-chico">Ver historial</button></Link>
        </div>
      </div>
    </div>
  );
}
