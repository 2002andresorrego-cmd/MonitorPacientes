const mongoose = require('mongoose');

// Conecta a MongoDB usando la URI del archivo .env
async function conectarDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Conectado a MongoDB');
  } catch (error) {
    console.error('❌ Error al conectar a MongoDB:', error.message);
    console.error('   Revisa que tu MONGO_URI en el archivo .env sea correcto.');
    process.exit(1);
  }
}

module.exports = conectarDB;
