const mongoose = require('mongoose');

// Modelo único de Usuario con un campo "rol" que diferencia los tres perfiles.
// (En el diagrama de clases aparecen Paciente/Profesional/Administrador como clases
//  separadas; aquí se simplifican en una sola colección con rol, que es más simple
//  de implementar y explicar en la defensa.)
const usuarioSchema = new mongoose.Schema({
  nombre:       { type: String, required: true },
  email:        { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  rol:          { type: String, enum: ['paciente', 'profesional', 'administrador'], required: true },
  rut:          { type: String, trim: true },
  activo:       { type: Boolean, default: true },

  // Campos opcionales según el rol
  fechaNacimiento: { type: Date },        // paciente
  telefono:        { type: String },      // paciente
  antecedentes:    { type: String },      // paciente
  especialidad:    { type: String },      // profesional

  fechaRegistro: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Usuario', usuarioSchema);
