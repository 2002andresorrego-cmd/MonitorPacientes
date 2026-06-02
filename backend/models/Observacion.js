const mongoose = require('mongoose');

// Observación clínica escrita por un profesional (HU007 - base para extender)
const observacionSchema = new mongoose.Schema({
  paciente:    { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  profesional: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  texto:       { type: String, required: true },
  fechaHora:   { type: Date, default: Date.now }
});

module.exports = mongoose.model('Observacion', observacionSchema);
