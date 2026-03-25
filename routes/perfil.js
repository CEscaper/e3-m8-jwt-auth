// se importa express para crear las rutas
const express = require('express');

// se importa el middleware de verificacion de token
const verificarToken = require('../middlewares/verificarToken');

const router = express.Router();

// ruta protegida que solo pueden ver usuarios con token valido
router.get('/perfil', verificarToken, (req, res) => {
  res.json({
    mensaje: 'acceso concedido al perfil',
    usuario: req.usuario
  });
});

// se exporta el router para usarlo en app.js
module.exports = router;