import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function DashboardProfesional() {
  const [pacientes, setPacientes] = useState([]);
  const [alertas, setAlertas] = useState([]);

  useEffect(() => {
    api.get('/pacientes/asignados').then(r => setPacientes(r.data));
    api.get('/alertas').then(r => setAlertas(r.data));
  }, []);

  return (
    <div className="contenedor">
      <h1 className="titulo-pagina">Panel del Profesional</h1>
      <p className="subtitulo">Tus pacientes asignados y sus alertas recientes.</p>

      <div className="grid" style={{ marginBottom: 20 }}>
        <div className="metric"><div className="valor">{pacientes.length}</div><div className="label">Pacientes asignados</div></div>
        <div className="metric"><div className="valor" style={{ color: 'var(--rojo)' }}>{alertas.length}</div><div className="label">Alertas</div></div>
      </div>

      <div className="card">
        <h3>Mis pacientes</h3>
        <p className="subtitulo">Haz clic en un paciente para ver sus signos vitales (HU004).</p>
        <table>
          <thead><tr><th>Nombre</th><th>RUT</th><th>Teléfono</th><th></th></tr></thead>
          <tbody>
            {pacientes.map(p => (
              <tr key={p._id} className="fila-link">
                <td>{p.nombre}</td>
                <td>{p.rut || '-'}</td>
                <td>{p.telefono || '-'}</td>
                <td><Link to={`/profesional/paciente/${p._id}`}>Ver signos →</Link></td>
              </tr>
            ))}
            {pacientes.length === 0 && <tr><td colSpan="4">No tienes pacientes asignados.</td></tr>}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>⚠️ Alertas recientes (HU005)</h3>
        <table>
          <thead><tr><th>Paciente</th><th>Descripción</th><th>Fecha</th></tr></thead>
          <tbody>
            {alertas.map(a => (
              <tr key={a._id}>
                <td>{a.paciente?.nombre || '-'}</td>
                <td>{a.descripcion}</td>
                <td>{new Date(a.fechaHora).toLocaleString('es-CL')}</td>
              </tr>
            ))}
            {alertas.length === 0 && <tr><td colSpan="3">Sin alertas activas.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
