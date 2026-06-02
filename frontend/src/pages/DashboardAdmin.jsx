import { useEffect, useState } from 'react';
import api from '../api';

export default function DashboardAdmin() {
  const [usuarios, setUsuarios] = useState([]);
  const [nuevo, setNuevo] = useState({ nombre: '', email: '', password: '', rol: 'profesional', rut: '' });
  const [asig, setAsig] = useState({ pacienteId: '', profesionalId: '' });
  const [msg, setMsg] = useState(null);

  function cargar() {
    api.get('/usuarios').then(r => setUsuarios(r.data));
  }
  useEffect(() => { cargar(); }, []);

  const pacientes = usuarios.filter(u => u.rol === 'paciente');
  const profesionales = usuarios.filter(u => u.rol === 'profesional');

  async function crearUsuario(e) {
    e.preventDefault();
    setMsg(null);
    try {
      await api.post('/usuarios', nuevo);
      setMsg({ tipo: 'ok', texto: 'Usuario creado correctamente' });
      setNuevo({ nombre: '', email: '', password: '', rol: 'profesional', rut: '' });
      cargar();
    } catch (err) {
      setMsg({ tipo: 'error', texto: err.response?.data?.mensaje || 'Error' });
    }
  }

  async function asignar(e) {
    e.preventDefault();
    setMsg(null);
    try {
      const { data } = await api.post('/asignaciones', asig);
      setMsg({ tipo: 'ok', texto: data.mensaje });
    } catch (err) {
      setMsg({ tipo: 'error', texto: err.response?.data?.mensaje || 'Error' });
    }
  }

  return (
    <div className="contenedor">
      <h1 className="titulo-pagina">Panel de Administración</h1>
      <p className="subtitulo">Gestión de usuarios y asignaciones del sistema.</p>

      {msg && <div className={`mensaje ${msg.tipo}`}>{msg.texto}</div>}

      <div className="card">
        <h3>Crear usuario (HU008)</h3>
        <form onSubmit={crearUsuario}>
          <div className="grid">
            <div className="campo"><label>Nombre</label>
              <input value={nuevo.nombre} onChange={e => setNuevo({ ...nuevo, nombre: e.target.value })} required /></div>
            <div className="campo"><label>Correo</label>
              <input type="email" value={nuevo.email} onChange={e => setNuevo({ ...nuevo, email: e.target.value })} required /></div>
            <div className="campo"><label>Contraseña</label>
              <input type="password" value={nuevo.password} onChange={e => setNuevo({ ...nuevo, password: e.target.value })} required /></div>
            <div className="campo"><label>Rol</label>
              <select value={nuevo.rol} onChange={e => setNuevo({ ...nuevo, rol: e.target.value })}>
                <option value="profesional">Profesional</option>
                <option value="paciente">Paciente</option>
                <option value="administrador">Administrador</option>
              </select></div>
          </div>
          <button className="btn btn-chico" type="submit">Crear usuario</button>
        </form>
      </div>

      <div className="card">
        <h3>Asignar paciente a profesional (HU010)</h3>
        <form onSubmit={asignar}>
          <div className="grid">
            <div className="campo"><label>Paciente</label>
              <select value={asig.pacienteId} onChange={e => setAsig({ ...asig, pacienteId: e.target.value })} required>
                <option value="">Selecciona...</option>
                {pacientes.map(p => <option key={p._id} value={p._id}>{p.nombre}</option>)}
              </select></div>
            <div className="campo"><label>Profesional</label>
              <select value={asig.profesionalId} onChange={e => setAsig({ ...asig, profesionalId: e.target.value })} required>
                <option value="">Selecciona...</option>
                {profesionales.map(p => <option key={p._id} value={p._id}>{p.nombre}</option>)}
              </select></div>
          </div>
          <button className="btn btn-chico" type="submit">Asignar</button>
        </form>
      </div>

      <div className="card">
        <h3>Usuarios del sistema ({usuarios.length})</h3>
        <table>
          <thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Estado</th></tr></thead>
          <tbody>
            {usuarios.map(u => (
              <tr key={u._id}>
                <td>{u.nombre}</td><td>{u.email}</td>
                <td><span className="rol-badge" style={{ color: '#334155', background: '#e2e8f0' }}>{u.rol}</span></td>
                <td>{u.activo ? 'Activo' : 'Inactivo'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
