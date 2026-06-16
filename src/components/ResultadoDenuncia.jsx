/*
  Muestra el resultado de una denuncia consultada.
  También permite imprimir o descargar un informe básico.
*/
function ResultadoDenuncia({ denuncia }) {
  if (!denuncia) {
    return null;
  }

  const descargarInforme = () => {
    const contenido = `
SISTEMA DE GESTIÓN POLICIAL
INFORME DE CONSULTA DE DENUNCIA

Radicado: ${denuncia.numeroRadicado}
Ciudadano: ${denuncia.nombresApellidos}
Documento: ${denuncia.numeroDocumento}
Teléfono: ${denuncia.telefonoCelular}
Fecha y hora del incidente: ${denuncia.fechaHoraIncidente}
Lugar del incidente: ${denuncia.lugarIncidente}
Latitud: ${denuncia.latitud}
Longitud: ${denuncia.longitud}
Estado actual: ${denuncia.estadoActual}
Descripción del estado: ${denuncia.descripcionEstado}

Descripción detallada:
${denuncia.descripcionDetallada}
`;

    const blob = new Blob([contenido], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");

    enlace.href = url;
    enlace.download = `denuncia_${denuncia.numeroRadicado}.txt`;
    enlace.click();

    URL.revokeObjectURL(url);
  };

  return (
    <section className="resultado-denuncia">
      <div className="resultado-header">
        <div>
          <h2>Resultado de la consulta</h2>
          <p>Información encontrada para el número de radicado.</p>
        </div>

        <span className="estado-denuncia">{denuncia.estadoActual}</span>
      </div>

      <div className="resultado-grid">
        <div>
          <span>Radicado</span>
          <strong>{denuncia.numeroRadicado}</strong>
        </div>

        <div>
          <span>Ciudadano</span>
          <strong>{denuncia.nombresApellidos}</strong>
        </div>

        <div>
          <span>Documento</span>
          <strong>{denuncia.numeroDocumento}</strong>
        </div>

        <div>
          <span>Teléfono</span>
          <strong>{denuncia.telefonoCelular}</strong>
        </div>

        <div>
          <span>Fecha y hora del incidente</span>
          <strong>{denuncia.fechaHoraIncidente}</strong>
        </div>

        <div>
          <span>Lugar</span>
          <strong>{denuncia.lugarIncidente}</strong>
        </div>

        <div>
          <span>Latitud</span>
          <strong>{denuncia.latitud}</strong>
        </div>

        <div>
          <span>Longitud</span>
          <strong>{denuncia.longitud}</strong>
        </div>
      </div>

      <div className="descripcion-resultado">
        <h3>Descripción de la denuncia</h3>
        <p>{denuncia.descripcionDetallada}</p>
      </div>

      <div className="descripcion-resultado">
        <h3>Descripción del estado</h3>
        <p>{denuncia.descripcionEstado}</p>
      </div>

      <div className="acciones-informe">
        <button type="button" onClick={() => window.print()}>
          Imprimir
        </button>

        <button type="button" onClick={descargarInforme}>
          Descargar informe
        </button>
      </div>
    </section>
  );
}

export default ResultadoDenuncia;