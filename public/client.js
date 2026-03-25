// se verifica en que pagina estamos para ejecutar el codigo correcto
if (document.getElementById('formRegistro')) {

  // logica del formulario de registro
  document.getElementById('formRegistro').addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const respuesta = await fetch('/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const datos = await respuesta.json();
    document.getElementById('mensaje').textContent = datos.mensaje;
  });
}

if (document.getElementById('formLogin')) {

  // logica del formulario de login
  document.getElementById('formLogin').addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const respuesta = await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const datos = await respuesta.json();

    if (datos.token) {
      // se guarda el token en el navegador
      localStorage.setItem('token', datos.token);
      document.getElementById('mensaje').textContent = 'login exitoso';
    } else {
      document.getElementById('mensaje').textContent = datos.mensaje;
    }
  });

  // logica del boton ver perfil
  document.getElementById('btnPerfil').addEventListener('click', async () => {
    const token = localStorage.getItem('token');

    const respuesta = await fetch('/perfil', {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    const datos = await respuesta.json();
    document.getElementById('mensaje').textContent = JSON.stringify(datos);
  });
}