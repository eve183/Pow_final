console.log("Sitio cargado correctamente");

const formulario = document.getElementById("formularioContacto");

if (formulario) {
  formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const datos = {
      nombre: formulario.nombre.value.trim(),
      correo: formulario.correo.value.trim(),
      telefono: formulario.telefono.value.trim(),
      asunto: formulario.asunto.value.trim(),
      mensaje: formulario.mensaje.value.trim(),
    };

    const nombreValido = /^[a-zA-ZÁÉÍÓÚáéíóúñÑ\s]{3,}$/;

    const correoValido = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;

    const telefonoValido = /^[0-9]{10}$/;

    if (!nombreValido.test(datos.nombre)) {
      console.log("Nombre inválido");
      return;
    }

    if (!correoValido.test(datos.correo)) {
      console.log("Correo inválido");
      return;
    }

    if (!telefonoValido.test(datos.telefono)) {
      console.log("Teléfono inválido");
      return;
    }

    if (datos.asunto.length < 3) {
      console.log("Asunto inválido");
      return;
    }

    if (datos.mensaje.length < 10) {
      console.log("Mensaje inválido");
      return;
    }

    console.log(datos);
    console.log("Formulario enviado correctamente");
  });
}

const btnTema = document.getElementById("btnTema");

if (btnTema) {
  btnTema.addEventListener("click", () => {
    localStorage.setItem("preferencia", "guardada");

    console.log("Preferencia guardada");
  });
}

const preferencia = localStorage.getItem("preferencia");

if (preferencia) {
  console.log("Preferencia encontrada");
}

const imagenes = document.querySelectorAll(".imagen-galeria");

imagenes.forEach((imagen) => {
  imagen.addEventListener("click", () => {
    console.log("Imagen seleccionada");
  });
});

const btnNoticias = document.getElementById("btnNoticias");

const contenedorNoticias = document.getElementById("contenedorNoticias");

if (btnNoticias) {
  btnNoticias.addEventListener("click", cargarNoticias);
}

function cargarNoticias() {
  if (!contenedorNoticias) {
    return;
  }

  console.log("Cargando noticias");

  fetch(
    "https://newsapi.org/v2/everything?q=derechos%20mujeres%20colombia&language=es&pageSize=6&apiKey=228ea7ae49cb4a3e9d04c166fa1d093e",
  )
    .then((respuesta) => respuesta.json())

    .then((datos) => {
      contenedorNoticias.innerHTML = "";

      datos.articles.forEach((noticia) => {
        contenedorNoticias.innerHTML += `

            <div class="col-md-4">

                <div class="card noticia-card h-100">

                    <img
                    src="${noticia.urlToImage}"
                    class="card-img-top"
                    alt="Noticia">

                    <div class="card-body">

                        <h5 class="card-title">

                            ${noticia.title}

                        </h5>

                        <p class="card-text">

                            ${noticia.description || "Sin descripción disponible"}

                        </p>

                        <a
                        href="${noticia.url}"
                        target="_blank"
                        class="btn btn-verde">

                        Leer más

                        </a>

                    </div>

                </div>

            </div>

            `;
      });

      console.log("Noticias cargadas correctamente");
    })

    .catch(() => {
      console.log("Error al cargar noticias");
    });
}

const botonesServicio = document.querySelectorAll(".btn-servicio");

botonesServicio.forEach((boton) => {
  boton.addEventListener("click", () => {
    console.log("Servicio seleccionado");
  });
});
