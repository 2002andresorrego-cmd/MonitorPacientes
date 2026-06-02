import { useState } from 'react';
import api from '../api';

const campos = [
  { name: 'presionSistolica',  label: 'Presión sistólica (mmHg)' },
  { name: 'presionDiastolica', label: 'Presión diastólica (mmHg)' },
  { name: 'frecuenciaCardiaca',label: 'Frecuencia cardíaca (lpm)' },
  { name: 'temperatura',       label: 'Temperatura (°C)' },
  { name: 'saturacionOxigeno', label: 'Saturación O₂ (%)' },
  { name: 'glucosa',           label: 'Glucosa (mg/dL)' }
];

export default function RegistrarSignos() {
  const [form, setForm] = useState({});
  const [resultado, setResultado] = useState(null);

  function cambiar(e) {
    setForm({ ...form, [e.target.name]: Number(e.target.value) });
  }

  async function enviar(e) {
    e.preventDefault();
    setResultado(null);
    try {
      const { data } = await api.post('/signos', form);
      setResultado({ tipo: data.alerta ? 'alerta' : 'ok', texto: data.mensaje });
      e.target.reset();
      setForm({});
    } catch (err) {
      setResultado({ tipo: 'error', texto: err.response?.data?.mensaje || 'Error al guardar' });
    }
  }

  return (
    <div className="contenedor">
      <h1 className="titulo-pagina">Registrar signos vitales</h1>
      <p className="subtitulo">Ingresa los valores obtenidos en tu medición.</p>

      {resultado && <div className={`mensaje ${resultado.tipo}`}>{resultado.texto}</div>}

      <div className="card">
        <form onSubmit={enviar}>
          <div className="grid">
            {campos.map(c => (
              <div className="campo" key={c.name}>
                <label>{c.label}</label>
                <input name={c.name} type="number" step="0.1" onChange={cambiar} required />
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16 }}>
            <button className="btn btn-chico" type="submit">Guardar registro</button>
          </div>
        </form>
      </div>
      <p className="subtitulo">
        💡 Prueba con valores normales (ej. presión 120/80, temperatura 36.6) y luego con uno
        alto (ej. presión 170/100) para ver cómo se dispara una alerta automática.
      </p>
    </div>
  );
}
