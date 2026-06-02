const mongoose = require('mongoose');

// Registro de signos vitales ingresado por un paciente (HU003)
const signoVitalSchema = new mongoose.Schema({
  paciente:          { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  presionSistolica:  { type: Number, required: true },
  presionDiastolica: { type: Number, required: true },
  frecuenciaCardiaca:{ type: Number, required: true },
  temperatura:       { type: Number, required: true },
  saturacionOxigeno: { type: Number, required: true },
  glucosa:           { type: Number, required: true },
  estado:            { type: String, enum: ['normal', 'alerta'], default: 'normal' },
  fechaHora:         { type: Date, default: Date.now }
});

module.exports = mongoose.model('SignoVital', signoVitalSchema);
