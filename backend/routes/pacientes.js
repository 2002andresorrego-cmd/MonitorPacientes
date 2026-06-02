const express = require('express');
const Usuario = require('../models/Usuario');
const Asignacion = require('../models/Asignacion');
const { verificarToken, permitirRoles } = require('../middleware/auth');

const router = express.Router();

// GET /api/pacientes/asignados  -> Pacientes asignados al profesional logueado (HU004)
router.get('/asignados', verificarToken, permitirRoles('profesional'), async (req, res) => {
  const asignaciones = await Asignacion.find({ profesional: req.usuario.id }).populate('paciente', '-passwordHash');
  const pacientes = asignaciones.map(a => a.paciente).filter(Boolean);
  res.json(pacientes);
});

// GET /api/pacientes?q=texto  -> Búsqueda de pacientes (HU006 - base para extender)
router.get('/', verificarToken, permitirRoles('profesional', 'administrador'), async (req, res) => {
  const q = req.query.q || '';
  const filtro = {
    rol: 'paciente',
    $or: [
      { nombre: { $regex: q, $options: 'i' } },
      { rut: { $regex: q, $options: 'i' } }
    ]
  };
  const pacientes = await Usuario.find(filtro).select('-passwordHash').limit(50);
  res.json(pacientes);
});

module.exports = router;
