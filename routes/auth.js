// se importa express para crear las rutas
const express = require('express');

// se importa bcryptjs para hashear las contrasenas
const bcrypt = require('bcryptjs');

// se importa jsonwebtoken para crear los tokens
const jwt = require('jsonwebtoken');

const router = express.Router();

const SECRET_KEY = 'estaClaveSecreta';

// array que simula la base de datos de usuarios
const users = [];

// ruta para registrar un nuevo usuario
router.post('/register', async (req, res) => {
  const { username, password } = req.body;

  const usuarioExiste = users.find(u => u.username === username);
  if (usuarioExiste) {
    return res.status(409).json({ mensaje: 'el nombre de usuario ya esta en uso' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const nuevoUsuario = { username, password: hashedPassword };
  users.push(nuevoUsuario);

  res.status(201).json({ mensaje: 'usuario registrado correctamente' });
});

// ruta para iniciar sesion
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  const usuario = users.find(u => u.username === username);
  if (!usuario) {
    return res.status(401).json({ mensaje: 'credenciales invalidas' });
  }

  const contrasenaCorrecta = await bcrypt.compare(password, usuario.password);
  if (!contrasenaCorrecta) {
    return res.status(401).json({ mensaje: 'credenciales invalidas' });
  }

  const payload = { username: usuario.username };
  const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '1h' });

  res.json({ token });
});

// se exporta el router para usarlo en app.js
module.exports = router;