const express = require('express');
const Asignacion = require('../models/Asignacion');
const Usuario = require('../models/Usuario');
const { verificarToken, permitirRoles } = require('../middleware/auth');

const router = express.Router();

// GET /api/asignaciones  -> Listar todas las asignaciones (admin)
router.get('/', verificarToken, permitirRoles('administrador'), async (req, res) => {
  const asignaciones = await Asignacion.find()
    .populate('paciente', 'nombre email')
    .populate('profesional', 'nombre email');
  res.json(asignaciones);
});

// POST /api/asignaciones  -> Asignar un paciente a un profesional (HU010)
router.post('/', verificarToken, permitirRoles('administrador'), async (req, res) => {
  try {
    const { pacienteId, profesionalId } = req.body;
    const existe = await Asignacion.findOne({ paciente: pacienteId, profesional: profesionalId });
    if (existe) {
      return res.status(400).json({ mensaje: 'Este paciente ya está asignado a este profesional' });
    }
    const asignacion = await Asignacion.create({ paciente: pacienteId, profesional: profesionalId });
    res.status(201).json({ mensaje: 'Asignación realizada correctamente', asignacion });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al asignar', error: error.message });
  }
});

module.exports = router;
