require('dotenv').config();
const express = require('express');
const cors = require('cors');
const conectarDB = require('./config/db');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas de la API
app.use('/api/auth', require('./routes/auth'));
app.use('/api/signos', require('./routes/signos'));
app.use('/api/pacientes', require('./routes/pacientes'));
app.use('/api/usuarios', require('./routes/usuarios'));
app.use('/api/asignaciones', require('./routes/asignaciones'));
app.use('/api/alertas', require('./routes/alertas'));

// Ruta de prueba para verificar que el servidor está vivo
app.get('/api/ping', (req, res) => res.json({ mensaje: 'API funcionando 🚀' }));

const PORT = process.env.PORT || 5000;

// Conectar a la base de datos y luego levantar el servidor
conectarDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Servidor backend en http://localhost:${PORT}`));
});
