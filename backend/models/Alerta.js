const mongoose = require('mongoose');

// Alerta generada automáticamente cuando un signo vital sale de rango (HU005)
const alertaSchema = new mongoose.Schema({
  paciente:    { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  signoVital:  { type: mongoose.Schema.Types.ObjectId, ref: 'SignoVital' },
  descripcion: { type: String, required: true },
  estado:      { type: String, enum: ['activa', 'resuelta'], default: 'activa' },
  fechaHora:   { type: Date, default: Date.now }
});

module.exports = mongoose.model('Alerta', alertaSchema);
