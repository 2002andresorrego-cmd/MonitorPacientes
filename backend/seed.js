// Script que llena la base de datos con datos de prueba para la demo.
// Ejecutar con:  npm run seed
require('dotenv').config();
const bcrypt = require('bcryptjs');
const conectarDB = require('./config/db');
const Usuario = require('./models/Usuario');
const SignoVital = require('./models/SignoVital');
const Alerta = require('./models/Alerta');
const Asignacion = require('./models/Asignacion');
const Observacion = require('./models/Observacion');

async function seed() {
  await conectarDB();

  // Borra todo lo anterior para empezar limpio
  await Promise.all([
    Usuario.deleteMany({}), SignoVital.deleteMany({}),
    Alerta.deleteMany({}), Asignacion.deleteMany({}), Observacion.deleteMany({})
  ]);
  console.log('🧹 Base de datos limpiada');

  const hash = await bcrypt.hash('demo123', 10);
  const hashAdmin = await bcrypt.hash('admin123', 10);

  // --- Usuarios ---
  const admin = await Usuario.create({
    nombre: 'Admin Sistema', email: 'admin@demo.cl', passwordHash: hashAdmin,
    rol: 'administrador', rut: '11.111.111-1'
  });

  const drGarcia = await Usuario.create({
    nombre: 'Dr. Juan García', email: 'dr.garcia@demo.cl', passwordHash: hash,
    rol: 'profesional', rut: '12.222.222-2', especialidad: 'Cardiología'
  });
  const draLopez = await Usuario.create({
    nombre: 'Dra. Ana López', email: 'dra.lopez@demo.cl', passwordHash: hash,
    rol: 'profesional', rut: '13.333.333-3', especialidad: 'Medicina Interna'
  });

  const pac1 = await Usuario.create({
    nombre: 'María Pérez', email: 'maria@demo.cl', passwordHash: hash,
    rol: 'paciente', rut: '14.444.444-4', telefono: '+56911111111'
  });
  const pac2 = await Usuario.create({
    nombre: 'Pedro Soto', email: 'pedro@demo.cl', passwordHash: hash,
    rol: 'paciente', rut: '15.555.555-5', telefono: '+56922222222'
  });
  const pac3 = await Usuario.create({
    nombre: 'Carla Díaz', email: 'carla@demo.cl', passwordHash: hash,
    rol: 'paciente', rut: '16.666.666-6', telefono: '+56933333333'
  });

  // --- Asignaciones (paciente -> profesional) ---
  await Asignacion.create({ paciente: pac1._id, profesional: drGarcia._id });
  await Asignacion.create({ paciente: pac2._id, profesional: drGarcia._id });
  await Asignacion.create({ paciente: pac3._id, profesional: draLopez._id });

  // --- Signos vitales de ejemplo (algunos normales, uno con alerta) ---
  await SignoVital.create({
    paciente: pac1._id, presionSistolica: 120, presionDiastolica: 80,
    frecuenciaCardiaca: 72, temperatura: 36.6, saturacionOxigeno: 98, glucosa: 95,
    estado: 'normal'
  });
  const signoAlerta = await SignoVital.create({
    paciente: pac1._id, presionSistolica: 165, presionDiastolica: 100,
    frecuenciaCardiaca: 110, temperatura: 38.2, saturacionOxigeno: 91, glucosa: 95,
    estado: 'alerta'
  });
  await Alerta.create({
    paciente: pac1._id, signoVital: signoAlerta._id,
    descripcion: 'Presión sistólica alta (165, máximo normal 140); Saturación de oxígeno baja (91, mínimo normal 95)'
  });

  console.log('\n✅ Datos de prueba creados. Cuentas para iniciar sesión:');
  console.log('   ADMIN        -> admin@demo.cl / admin123');
  console.log('   PROFESIONAL  -> dr.garcia@demo.cl / demo123');
  console.log('   PROFESIONAL  -> dra.lopez@demo.cl / demo123');
  console.log('   PACIENTE     -> maria@demo.cl / demo123  (tiene una alerta de ejemplo)');
  console.log('   PACIENTE     -> pedro@demo.cl / demo123');
  console.log('   PACIENTE     -> carla@demo.cl / demo123');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
