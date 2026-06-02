import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Registro() {
  const { registrar } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nombre: '', email: '', password: '', rut: '', telefono: '' });
  const [error, setError] = useState('');

  function cambiar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function enviar(e) {
    e.preventDefault();
    setError('');
    try {
      await registrar(form);
      navigate('/paciente');
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al registrarse');
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo">Registro de Paciente</div>
        <div className="auth-sub">Crea tu cuenta para comenzar el monitoreo</div>

        {error && <div className="mensaje error">{error}</div>}

        <form onSubmit={enviar}>
          <div className="campo"><label>Nombre completo</label>
            <input name="nombre" value={form.nombre} onChange={cambiar} required /></div>
          <div className="campo"><label>RUT</label>
            <input name="rut" value={form.rut} onChange={cambiar} placeholder="12.345.678-9" /></div>
          <div className="campo"><label>Correo electrónico</label>
            <input name="email" type="email" value={form.email} onChange={cambiar} required /></div>
          <div className="campo"><label>Teléfono</label>
            <input name="telefono" value={form.telefono} onChange={cambiar} /></div>
          <div className="campo"><label>Contraseña</label>
            <input name="password" type="password" value={form.password} onChange={cambiar} required /></div>
          <button className="btn" type="submit">Crear cuenta</button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 18, fontSize: 14 }}>
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}
