const jwt = require('jsonwebtoken');

// Verifica que la petición traiga un token JWT válido en la cabecera Authorization.
// Si es válido, agrega los datos del usuario a req.usuario.
function verificarToken(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ mensaje: 'No autorizado: falta el token' });
  }
  const token = header.split(' ')[1];
  try {
    const datos = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = datos; // { id, rol, nombre }
    next();
  } catch (error) {
    return res.status(401).json({ mensaje: 'Token inválido o expirado' });
  }
}

// Genera un middleware que solo deja pasar a ciertos roles.
// Ejemplo: permitirRoles('administrador') o permitirRoles('profesional', 'administrador')
function permitirRoles(...rolesPermitidos) {
  return (req, res, next) => {
    if (!rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({ mensaje: 'Acceso denegado para tu rol' });
    }
    next();
  };
}

module.exports = { verificarToken, permitirRoles };
