// se importa express para crear el servidor
const express = require('express');

// se importan las rutas
const authRoutes = require('./routes/auth');
const perfilRoutes = require('./routes/perfil');

const app = express();

// se permite que el servidor entienda JSON en las solicitudes
app.use(express.json());

// se sirven los archivos estaticos de la carpeta public
app.use(express.static('public'));

// se conectan las rutas al servidor
app.use(authRoutes);
app.use(perfilRoutes);

app.listen(3000, () => {
  console.log('servidor corriendo en el puerto 3000');
});