const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');
const { verificarToken } = require('../middleware/auth');

const router = express.Router();

// Crea un token JWT para un usuario
function crearToken(usuario) {
  return jwt.sign(
    { id: usuario._id, rol: usuario.rol, nombre: usuario.nombre },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );
}

// POST /api/auth/register  -> Registro de paciente (HU002)
// Por defecto crea un paciente. (La creación de profesionales/admin la hace el admin.)
router.post('/register', async (req, res) => {
  try {
    const { nombre, email, password, rut, fechaNacimiento, telefono, antecedentes } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({ mensaje: 'Faltan campos obligatorios' });
    }

    const existe = await Usuario.findOne({ email: email.toLowerCase() });
    if (existe) {
      return res.status(400).json({ mensaje: 'Ya existe una cuenta con ese correo' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const usuario = await Usuario.create({
      nombre, email, passwordHash, rol: 'paciente',
      rut, fechaNacimiento, telefono, antecedentes
    });

    res.status(201).json({
      mensaje: 'Cuenta creada con éxito',
      token: crearToken(usuario),
      usuario: { id: usuario._id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol }
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
  }
});

// POST /api/auth/login  -> Inicio de sesión seguro (HU001)
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const usuario = await Usuario.findOne({ email: (email || '').toLowerCase() });
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Credenciales incorrectas, intente nuevamente' });
    }
    if (!usuario.activo) {
      return res.status(403).json({ mensaje: 'La cuenta está desactivada' });
    }
    const coincide = await bcrypt.compare(password, usuario.passwordHash);
    if (!coincide) {
      return res.status(401).json({ mensaje: 'Credenciales incorrectas, intente nuevamente' });
    }
    res.json({
      mensaje: 'Bienvenido a la plataforma',
      token: crearToken(usuario),
      usuario: { id: usuario._id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol }
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
  }
});

// GET /api/auth/me  -> Devuelve los datos del usuario logueado
router.get('/me', verificarToken, async (req, res) => {
  const usuario = await Usuario.findById(req.usuario.id).select('-passwordHash');
  res.json(usuario);
});

module.exports = router;
