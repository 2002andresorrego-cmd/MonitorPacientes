const express = require('express');
const Alerta = require('../models/Alerta');
const Asignacion = require('../models/Asignacion');
const { verificarToken, permitirRoles } = require('../middleware/auth');

const router = express.Router();

// GET /api/alertas  -> Alertas de los pacientes asignados al profesional (HU005)
router.get('/', verificarToken, permitirRoles('profesional'), async (req, res) => {
  const asignaciones = await Asignacion.find({ profesional: req.usuario.id });
  const idsPacientes = asignaciones.map(a => a.paciente);
  const alertas = await Alerta.find({ paciente: { $in: idsPacientes } })
    .populate('paciente', 'nombre')
    .sort({ fechaHora: -1 });
  res.json(alertas);
});

module.exports = router;
