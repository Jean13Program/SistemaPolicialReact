import { useState } from "react";
import HeaderCiudadano from "../components/HeaderCiudadano";
import { consultarDenuncia } from "../services/denunciaService";

// Este es el componente encargado de consultar el estado de una denuncia
function ConsultaDenuncias({ onNavigate }) {
  const [menuActivo, setMenuActivo] = useState(false);
  const [numeroRadicado, setNumeroRadicado] = useState("");
  const [numeroDocumento, setNumeroDocumento] = useState("");
  const [resultado, setResultado] = useState(null);
  const [toast, setToast] = useState("");

  const toggleMenu = () => {
    setMenuActivo(!menuActivo);
  };

  const mostrarToast = (mensaje) => {
    setToast(mensaje);

    setTimeout(() => {
      setToast("");
    }, 3000);
  };

  // Se busca la denuncia por medio del número de radicado y numero de documento
  const buscarDenuncia = async () => {
    if (!numeroRadicado.trim()) {
      mostrarToast("Debe ingresar el número de radicado.");
      return;
    }

    if (!/^[0-9]{6,15}$/.test(numeroDocumento)) {
      mostrarToast("Debe ingresar un número de identificación válido.");
      return;
    }

    const respuesta = await consultarDenuncia(numeroRadicado, numeroDocumento);

    if (!respuesta.ok) {
      setResultado(null);
      mostrarToast(respuesta.mensaje);
      return;
    }

    setResultado(respuesta.denuncia);
    mostrarToast("Denuncia encontrada correctamente.");
  };

  // Se genera un archivo de texto que contiene toda la información de la denuncia que se consulto
  const descargarInforme = () => {
    mostrarToast("⬇️ Descargando archivo...");

    if (!resultado) return;

    const contenido = `
SISTEMA DE GESTIÓN POLICIAL
CONSULTA DE DENUNCIA

Número de radicado: ${resultado.numeroRadicado}
Documento: ${resultado.numeroDocumento}
Fecha y hora: ${resultado.fechaHoraIncidente}
Lugar: ${resultado.lugarIncidente}
Descripción: ${resultado.descripcionDetallada}
Estado actual: ${resultado.estadoActual}
Descripción del estado: ${resultado.descripcionEstado}
`;

    const archivo = new Blob([contenido], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(archivo);
    const enlace = document.createElement("a");

    enlace.href = url;
    enlace.download = `consulta_${resultado.numeroRadicado}.txt`;
    enlace.click();

    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div
        id="menu-overlay"
        className={menuActivo ? "menu-overlay active" : "menu-overlay"}
        onClick={toggleMenu}
      ></div>

      <div id="side-menu" className={menuActivo ? "side-menu active" : "side-menu"}>
        <button className="close-btn" onClick={toggleMenu}>
          &times;
        </button>

        <div className="user-info" style={{ padding: "0 25px", marginBottom: "20px" }}>
          <span style={{ fontWeight: "bold", display: "block" }}>Usuario:</span>
          <span>Nombre de Usuario</span>
        </div>

        <nav>
          <a href="#" onClick={() => onNavigate("registro")}>
            Registro de Denuncias
          </a>

          <a href="#" className="menu-selected" onClick={() => onNavigate("consulta")}>
            Consulta de Denuncias
          </a>

          <a href="#">Gestión de Multas</a>

          <div className="menu-separator">
            <a href="#" onClick={() => onNavigate("panel")}>
              ← Volver al Panel
            </a>
            <a href="#">Ayuda</a>
            <a href="#" className="logout-side" onClick={() => onNavigate("panel")}>
              Cerrar Sesión
            </a>
          </div>
        </nav>
      </div>

      <HeaderCiudadano mostrarMenu={true} onToggleMenu={toggleMenu} onNavigate={onNavigate} />

      <nav className="breadcrumb-bar">
        <div className="container">
          <a href="#" onClick={() => onNavigate("panel")}>
            Inicio
          </a>{" "}
          / <span className="current-page">Consulta de denuncias</span>
        </div>
      </nav>

      <main className="dashboard-container form-page-container">
        <h1>Consulta del estado de denuncias</h1>

        <form className="denuncia-form" onSubmit={(e) => e.preventDefault()}>
          <section className="form-section">
            <h2>Formulario de búsqueda:</h2>

            <div className="form-grid-2-cols">
              <div className="form-group">
                <label htmlFor="num_radicado">Número de radicado:</label>
                <input
                  type="text"
                  id="num_radicado"
                  value={numeroRadicado}
                  onChange={(e) => setNumeroRadicado(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="numero_identificacion">
                  Número de identificación del denunciante:
                </label>

                <div className="input-group-mixed">
                  <select className="short-select">
                    <option value="cc">C.C</option>
                    <option value="ce">C.E</option>
                    <option value="ti">T.I</option>
                  </select>

                  <input
                    type="text"
                    id="numero_identificacion"
                    value={numeroDocumento}
                    onChange={(e) => setNumeroDocumento(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div style={{ marginTop: "20px" }}>
              <button type="button" className="btn-action btn-wireframe-gray" onClick={buscarDenuncia}>
                Buscar
              </button>
            </div>
          </section>

          <section className="form-section">
            <h2>Denuncias encontradas:</h2>

            {/* Esta es la tabla en la cual se muestra la denuncia encontrada */}
            <div className="table-responsive">
              <table className="results-table">
                <thead>
                  <tr>
                    <th>Número de Radicado</th>
                    <th>Fecha y hora</th>
                    <th>Lugar incidente</th>
                    <th>Descripción del incidente</th>
                  </tr>
                </thead>

                <tbody>
                  {resultado ? (
                    <tr>
                      <td>{resultado.numeroRadicado}</td>
                      <td>{resultado.fechaHoraIncidente}</td>
                      <td>{resultado.lugarIncidente}</td>
                      <td>{resultado.descripcionDetallada}</td>
                    </tr>
                  ) : (
                    <>
                      <tr>
                        <td>&nbsp;</td>
                        <td></td>
                        <td></td>
                        <td></td>
                      </tr>
                      <tr>
                        <td>&nbsp;</td>
                        <td></td>
                        <td></td>
                        <td></td>
                      </tr>
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="form-section" style={{ borderBottom: "none" }}>
            <div className="form-group" style={{ marginBottom: "30px" }}>
              <label htmlFor="estado_actual_select" style={{ fontWeight: "bold" }}>
                Estado actual:
              </label>

              <select id="estado_actual_select" style={{ maxWidth: "400px" }} value={resultado?.estadoActual || ""} readOnly>
                <option value="">Seleccione una para ver su estado actual... (En proceso...)</option>
                <option value="En proceso">En proceso</option>
                <option value="En investigación">En investigación</option>
                <option value="Cerrado">Cerrado</option>
              </select>
            </div>

            <div className="form-group date-time-group">
              <label>Fecha de la última actualización:</label>

              <div className="date-inputs">
                <input type="date" readOnly />
                <input type="time" value="00:00" readOnly />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="descripcion_estado">Descripción del estado actual:</label>
              <textarea
                id="descripcion_estado"
                rows="4"
                value={resultado?.descripcionEstado || ""}
                readOnly
              ></textarea>
            </div>
          </section>

        {/* Aqui estan los botones para la descarga o impresión del informe con la información de la denuncia */}
          <div className="form-actions-container" style={{ justifyContent: "center", gap: "20px" }}>
            <button
              type="button"
              className="btn-action btn-wireframe-gray"
              style={{ display: "flex", alignItems: "center", gap: "10px" }}
              onClick={() => window.print()}
            >
                <img src="/imagenes/impresora.png" alt="" className="btn-icon-placeholder" />
                Imprimir
            </button>

            <button
              type="button"
              className="btn-action btn-wireframe-blue"
              style={{ display: "flex", alignItems: "center", gap: "10px" }}
              onClick={descargarInforme}
            >
                <img src="/imagenes/descargar.png" alt="" className="btn-icon-placeholder" />
                Descargar
            </button>

            <a href="#" className="help-link-text" style={{ alignSelf: "center", marginLeft: "20px" }}>
              Ayuda...
            </a>
          </div>
        </form>
      </main>

      <div className={toast ? "toast show" : "toast"}>{toast}</div>
    </>
  );
}

export default ConsultaDenuncias;