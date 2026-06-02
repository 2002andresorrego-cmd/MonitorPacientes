const express = require('express');
const SignoVital = require('../models/SignoVital');
const Alerta = require('../models/Alerta');
const Asignacion = require('../models/Asignacion');
const { verificarToken, permitirRoles } = require('../middleware/auth');
const { evaluarSignos } = require('../utils/rangos');

const router = express.Router();

// POST /api/signos  -> El paciente registra sus signos vitales (HU003)
// Si algún valor sale de rango, se genera una alerta automática (HU005).
router.post('/', verificarToken, permitirRoles('paciente'), async (req, res) => {
  try {
    const { presionSistolica, presionDiastolica, frecuenciaCardiaca,
            temperatura, saturacionOxigeno, glucosa } = req.body;

    const datos = {
      paciente: req.usuario.id,
      presionSistolica, presionDiastolica, frecuenciaCardiaca,
      temperatura, saturacionOxigeno, glucosa
    };

    // Motor de alertas: comparar con rangos de normalidad
    const problemas = evaluarSignos(datos);
    datos.estado = problemas.length > 0 ? 'alerta' : 'normal';

    const signo = await SignoVital.create(datos);

    let alerta = null;
    if (problemas.length > 0) {
      alerta = await Alerta.create({
        paciente: req.usuario.id,
        signoVital: signo._id,
        descripcion: problemas.join('; ')
      });
    }

    res.status(201).json({
      mensaje: problemas.length > 0
        ? '⚠️ Datos guardados. Se generó una alerta por valores fuera de rango.'
        : '✅ Datos guardados correctamente. Todos los valores están normales.',
      signo,
      alerta
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al guardar', error: error.message });
  }
});

// GET /api/signos/mios  -> El paciente ve su propio historial (HU012)
router.get('/mios', verificarToken, permitirRoles('paciente'), async (req, res) => {
  const signos = await SignoVital.find({ paciente: req.usuario.id }).sort({ fechaHora: -1 });
  res.json(signos);
});

// GET /api/signos/paciente/:id  -> El profesional ve los signos de un paciente (HU004)
// Valida que el paciente esté asignado al profesional.
router.get('/paciente/:id', verificarToken, permitirRoles('profesional', 'administrador'), async (req, res) => {
  if (req.usuario.rol === 'profesional') {
    const asignado = await Asignacion.findOne({ paciente: req.params.id, profesional: req.usuario.id });
    if (!asignado) {
      return res.status(403).json({ mensaje: 'Este paciente no está asignado a ti' });
    }
  }
  const signos = await SignoVital.find({ paciente: req.params.id }).sort({ fechaHora: -1 });
  res.json(signos);
});

module.exports = router;
