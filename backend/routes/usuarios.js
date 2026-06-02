const express = require('express');
const bcrypt = require('bcryptjs');
const Usuario = require('../models/Usuario');
const { verificarToken, permitirRoles } = require('../middleware/auth');

const router = express.Router();

// Todas las rutas de este archivo son solo para administradores (HU008)

// GET /api/usuarios  -> Listar todos los usuarios
router.get('/', verificarToken, permitirRoles('administrador'), async (req, res) => {
  const usuarios = await Usuario.find().select('-passwordHash').sort({ fechaRegistro: -1 });
  res.json(usuarios);
});

// POST /api/usuarios  -> Crear un usuario con cualquier rol
router.post('/', verificarToken, permitirRoles('administrador'), async (req, res) => {
  try {
    const { nombre, email, password, rol, rut, especialidad } = req.body;
    if (!nombre || !email || !password || !rol) {
      return res.status(400).json({ mensaje: 'Faltan campos obligatorios' });
    }
    const existe = await Usuario.findOne({ email: email.toLowerCase() });
    if (existe) return res.status(400).json({ mensaje: 'El correo ya está registrado' });

    const passwordHash = await bcrypt.hash(password, 10);
    const usuario = await Usuario.create({ nombre, email, passwordHash, rol, rut, especialidad });
    res.status(201).json({ mensaje: 'Usuario creado', usuario: { ...usuario.toObject(), passwordHash: undefined } });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear usuario', error: error.message });
  }
});

// PATCH /api/usuarios/:id/estado  -> Activar/desactivar un usuario
router.patch('/:id/estado', verificarToken, permitirRoles('administrador'), async (req, res) => {
  const usuario = await Usuario.findByIdAndUpdate(req.params.id, { activo: req.body.activo }, { new: true }).select('-passwordHash');
  res.json(usuario);
});

module.exports = router;
