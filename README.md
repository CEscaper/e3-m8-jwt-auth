# JWT Auth

Ejercicio practico para aprender a implementar un sistema de registro y autenticacion completo usando JSON Web Tokens (JWT) en una API de Express.

## Descripcion

Una API con formularios en el navegador que permite registrar un usuario, iniciar sesion para obtener un token y acceder a una ruta protegida usando ese token.

## Estructura del proyecto

    e3-m8-jwt-auth/
    ├── middlewares/
    │   └── verificarToken.js
    ├── routes/
    │   ├── auth.js
    │   └── perfil.js
    ├── public/
    │   ├── register.html
    │   ├── login.html
    │   └── client.js
    ├── app.js
    ├── package.json
    └── README.md

## Instalacion

1. Instalar dependencias

    npm install

2. Ejecutar el servidor

    node app.js

3. Abrir el navegador en

    http://localhost:3000/register.html

## Endpoints

| Metodo | Ruta | Descripcion | Codigo de respuesta |
|--------|------|-------------|----------------------|
| POST | /register | Registra un nuevo usuario | 201 / 409 |
| POST | /login | Inicia sesion y devuelve un token | 200 / 401 |
| GET | /perfil | Devuelve los datos del usuario autenticado | 200 / 403 |

### Como probar la ruta protegida

La ruta /perfil requiere un token valido en el header de la solicitud con el siguiente formato:

    Authorization: Bearer eltoken123

## Flujo de autenticacion

1. El usuario se registra en /register con un username y password
2. La contrasena se hashea con bcrypt antes de guardarse
3. El usuario inicia sesion en /login con sus credenciales
4. Si las credenciales son correctas el servidor devuelve un token JWT
5. El token se guarda en el navegador con localStorage
6. El token se envia en cada solicitud a rutas protegidas
7. El middleware verificarToken valida el token antes de dar acceso

## Conceptos aplicados

- bcryptjs: se usa para hashear la contrasena antes de guardarla y para compararla al iniciar sesion sin necesidad de desencriptarla
- JWT: estandar para crear tokens de acceso. jwt.sign() crea el token y jwt.verify() lo valida
- Middleware: funcion que se ejecuta antes de la ruta protegida para verificar si el token es valido
- Header Authorization: encabezado estandar para enviar el token con el formato Bearer token
- localStorage: almacenamiento del navegador donde se guarda el token para no tener que iniciar sesion en cada solicitud
- express.Router(): permite separar las rutas en archivos independientes para mantener el codigo organizado
- express.static(): permite servir archivos HTML, CSS y JS directamente desde una carpeta sin necesidad de crear rutas para cada uno