import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function enviar(e) {
    e.preventDefault();
    setError('');
    try {
      const usuario = await login(email, password);
      // Redirige según el rol
      if (usuario.rol === 'paciente') navigate('/paciente');
      else if (usuario.rol === 'profesional') navigate('/profesional');
      else navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al iniciar sesión');
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo">🩺 Asistente de Monitoreo</div>
        <div className="auth-sub">Ingrese sus credenciales para acceder</div>

        {error && <div className="mensaje error">{error}</div>}

        <form onSubmit={enviar}>
          <div className="campo">
            <label>Correo electrónico</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                   placeholder="correo@demo.cl" required />
          </div>
          <div className="campo">
            <label>Contraseña</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                   placeholder="••••••••" required />
          </div>
          <button className="btn" type="submit">Iniciar Sesión</button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 18, fontSize: 14 }}>
          ¿Eres paciente nuevo? <Link to="/registro">Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
}
