import { useEffect, useState } from 'react';
import api from '../api';

export default function MiHistorial() {
  const [signos, setSignos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    api.get('/signos/mios').then(r => { setSignos(r.data); setCargando(false); });
  }, []);

  return (
    <div className="contenedor">
      <h1 className="titulo-pagina">Mi historial</h1>
      <p className="subtitulo">Todos tus registros, del más reciente al más antiguo.</p>

      <div className="card">
        {cargando ? <p>Cargando...</p> : signos.length === 0 ? (
          <p>Aún no has registrado ningún signo vital.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Fecha</th><th>Presión</th><th>F. Cardíaca</th>
                <th>Temp.</th><th>Sat. O₂</th><th>Glucosa</th><th>Estado</th>
              </tr>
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
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
