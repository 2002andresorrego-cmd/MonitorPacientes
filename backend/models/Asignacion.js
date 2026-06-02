const mongoose = require('mongoose');

// Vínculo entre un paciente y un profesional de la salud (HU010)
const asignacionSchema = new mongoose.Schema({
  paciente:    { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  profesional: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  fecha:       { type: Date, default: Date.now }
});

// Evita asignaciones duplicadas del mismo paciente al mismo profesional
asignacionSchema.index({ paciente: 1, profesional: 1 }, { unique: true });

module.exports = mongoose.model('Asignacion', asignacionSchema);
