import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

export default function PacienteDetalle() {
  const { id } = useParams();
  const [signos, setSignos] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/signos/paciente/${id}`)
      .then(r => setSignos(r.data))
      .catch(e => setError(e.response?.data?.mensaje || 'Error'));
  }, [id]);

  return (
    <div className="contenedor">
      <Link to="/profesional">← Volver</Link>
      <h1 className="titulo-pagina" style={{ marginTop: 12 }}>Signos vitales del paciente</h1>
      <p className="subtitulo">Registros en tiempo real, del más reciente al más antiguo (HU004).</p>

      {error && <div className="mensaje error">{error}</div>}

      <div className="card">
        <table>
          <thead>
            <tr><th>Fecha</th><th>Presión</th><th>F. Cardíaca</th><th>Temp.</th><th>Sat. O₂</th><th>Glucosa</th><th>Estado</th></tr>
          </thead>
          <tbody>
            {signos.map(s => (
              <tr key={s._id}>
                <td>{new Date(s.fechaHora).toLocaleString('es-CL')}</td>
                <td>{s.presionSistolica}/{s.presionDiastolica}</td>
                <td>{s.frecuenciaCardiaca}</td>
                <td>{s.temperatura}°</td>
                <td>{s.saturacionOxigeno}%</td>
                <td>{s.glucosa}</td>
                <td><span className={`badge ${s.estado}`}>{s.estado}</span></td>
              </tr>
            ))}
            {signos.length === 0 && !error && <tr><td colSpan="7">Este paciente no tiene registros.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
