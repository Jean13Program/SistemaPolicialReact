const API_BASE_URL = "http://localhost:8081";
const STORAGE_KEY = "sigpol_denuncias_react";

const usuariosEjemplo = {
  "1085203471": "Jeancarlo Castillo",
  "1080659411": "Marlon Narvaez",
  "1034901125": "Lina Arango",
};

/*
  Genera un número de radicado para la denuncia
*/
function generarRadicado() {
  const fecha = new Date();

  const pad = (valor) => String(valor).padStart(2, "0");

  const fechaTexto = [
    fecha.getFullYear(),
    pad(fecha.getMonth() + 1),
    pad(fecha.getDate()),
    pad(fecha.getHours()),
    pad(fecha.getMinutes()),
    pad(fecha.getSeconds()),
  ].join("");

  const aleatorio = Math.floor(1000 + Math.random() * 9000);

  return `RAD-${fechaTexto}-${aleatorio}`;
}

function obtenerDenunciasLocales() {
  const datos = localStorage.getItem(STORAGE_KEY);

  if (!datos) {
    return [];
  }

  try {
    return JSON.parse(datos);
  } catch {
    return [];
  }
}

function guardarDenunciaLocal(denuncia) {
  const denuncias = obtenerDenunciasLocales();
  const nuevasDenuncias = [denuncia, ...denuncias];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(nuevasDenuncias));
}

function construirFechaHora(fecha, hora) {
  return `${fecha} ${hora}:00`;
}

function normalizarDenuncia(denuncia) {
  return {
    idDenuncia: denuncia.idDenuncia || denuncia.id || Date.now(),
    idCiudadano: denuncia.idCiudadano || "",
    nombresApellidos:
      denuncia.nombresApellidos ||
      denuncia.nombreCompleto ||
      usuariosEjemplo[denuncia.numeroDocumento] ||
      "Ciudadano registrado",
    numeroDocumento: denuncia.numeroDocumento,
    numeroRadicado: denuncia.numeroRadicado,
    telefonoCelular: denuncia.telefonoCelular,
    fechaHoraIncidente:
      denuncia.fechaHoraIncidente ||
      construirFechaHora(denuncia.fechaIncidente, denuncia.horaIncidente),
    lugarIncidente: denuncia.lugarIncidente,
    latitud: denuncia.latitud,
    longitud: denuncia.longitud,
    descripcionDetallada: denuncia.descripcionDetallada,
    rutaPruebaAdjunta: denuncia.archivoPrueba || denuncia.rutaPruebaAdjunta || "",
    estadoActual: denuncia.estadoActual || "En proceso",
    descripcionEstado:
      denuncia.descripcionEstado ||
      "Denuncia radicada correctamente. Pendiente de revisión inicial.",
  };
}

/*
  Aqui registra la denuncia, primero intenta enviar los datos a la API 
  pero si no esta disponible como en este caso los guarda en LocalStorage
*/
export async function registrarDenuncia(datosFormulario) {
  const payload = {
    nombreCompleto: datosFormulario.nombreCompleto,
    tipoDocumento: datosFormulario.tipoDocumento,
    numeroDocumento: datosFormulario.numeroDocumento,
    correo: datosFormulario.correo,
    telefonoCelular: datosFormulario.telefonoCelular,
    fechaIncidente: datosFormulario.fechaIncidente,
    horaIncidente: datosFormulario.horaIncidente,
    lugarIncidente: datosFormulario.lugarIncidente,
    latitud: Number(datosFormulario.latitud),
    longitud: Number(datosFormulario.longitud),
    descripcionDetallada: datosFormulario.descripcionDetallada,
  };

  try {
    const respuesta = await fetch(`${API_BASE_URL}/api/denuncias`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const cuerpo = await respuesta.json();

    if (!respuesta.ok || cuerpo.estado === "ERROR") {
      return {
        ok: false,
        mensaje:
          cuerpo.mensaje ||
          "No fue posible registrar la denuncia desde la API del sistema.",
      };
    }

    const denunciaGuardada = normalizarDenuncia({
      ...payload,
      numeroRadicado: cuerpo.numeroRadicado || generarRadicado(),
      estadoActual: "En proceso",
      descripcionEstado:
        cuerpo.mensaje ||
        "Denuncia registrada correctamente desde la API Spring Boot.",
    });

    guardarDenunciaLocal(denunciaGuardada);

    return {
      ok: true,
      mensaje: cuerpo.mensaje || "Denuncia registrada correctamente.",
      numeroRadicado: denunciaGuardada.numeroRadicado,
    };
  } catch {
    if (!usuariosEjemplo[payload.numeroDocumento]) {
      return {
        ok: false,
        mensaje:
          "No fue posible registrar la denuncia. El ciudadano no existe en los usuarios de ejemplo del front-end.",
      };
    }

    const denunciaLocal = normalizarDenuncia({
      ...payload,
      numeroRadicado: generarRadicado(),
      nombresApellidos: usuariosEjemplo[payload.numeroDocumento],
      estadoActual: "En proceso",
      descripcionEstado:
        "Denuncia registrada correctamente en el componente front-end. Pendiente de revisión inicial.",
    });

    guardarDenunciaLocal(denunciaLocal);

    return {
      ok: true,
      mensaje: "Denuncia registrada correctamente en modo front-end.",
      numeroRadicado: denunciaLocal.numeroRadicado,
    };
  }
}

/*
  Aqui consulta la denuncia por medio del número de radicado y numero de documento
  de igual manera primero consulta a la API y si no esta disponible consulta en LocalStorage
*/
export async function consultarDenuncia(numeroRadicado, numeroDocumento) {
  const radicadoLimpio = numeroRadicado.trim();
  const documentoLimpio = numeroDocumento.trim();

  try {
    const respuesta = await fetch(
      `${API_BASE_URL}/api/denuncias/${encodeURIComponent(
        radicadoLimpio
      )}?documento=${encodeURIComponent(documentoLimpio)}`
    );

    const cuerpo = await respuesta.json();

    if (respuesta.ok && cuerpo.estado === "OK" && cuerpo.denuncia) {
      return {
        ok: true,
        denuncia: normalizarDenuncia(cuerpo.denuncia),
      };
    }
  } catch {
    /*
      Aqui consulta el almacenamiento local esto permite probar el front-end de manera independiente
    */
  }

  const denunciaLocal = obtenerDenunciasLocales().find(
    (denuncia) =>
      denuncia.numeroRadicado === radicadoLimpio &&
      denuncia.numeroDocumento === documentoLimpio
  );

  if (!denunciaLocal) {
    return {
      ok: false,
      mensaje: "No se encontró ninguna denuncia con esos datos.",
    };
  }

  return {
    ok: true,
    denuncia: normalizarDenuncia(denunciaLocal),
  };
}