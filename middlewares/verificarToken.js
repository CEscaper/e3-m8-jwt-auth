// se importa jsonwebtoken para verificar el token
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'estaClaveSecreta';

// middleware que verifica si el token es valido
function verificarToken(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(403).json({ mensaje: 'acceso denegado, se requiere token' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const payloadDecodificado = jwt.verify(token, SECRET_KEY);
    req.usuario = payloadDecodificado;
    next();
  } catch (error) {
    res.status(403).json({ mensaje: 'token invalido o expirado' });
  }
}

// se exporta el middleware para usarlo en otros archivos
module.exports = verificarToken;