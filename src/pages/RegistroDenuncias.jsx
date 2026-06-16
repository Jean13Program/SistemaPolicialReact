import { useState } from "react";
import HeaderCiudadano from "../components/HeaderCiudadano";
import { registrarDenuncia } from "../services/denunciaService";
import MapaLeaflet from "../components/MapaLeaflet";

// Determina el estado inicial del formulario de registro de denuncia
const datosIniciales = {
  nombreCompleto: "",
  tipoDocumento: "Cédula de Ciudadanía",
  numeroDocumento: "",
  correo: "",
  telefonoCelular: "",
  fechaIncidente: "",
  horaIncidente: "",
  lugarIncidente: "",
  latitud: "",
  longitud: "",
  descripcionDetallada: "",
  archivoPrueba: "",
};

// Este es el componente que se encarga del registro de las denuncias del ciudadano
function RegistroDenuncias({ onNavigate }) {
  const [menuActivo, setMenuActivo] = useState(false);
  const [datos, setDatos] = useState(datosIniciales);
  const [archivoNombre, setArchivoNombre] = useState("");
  const [toast, setToast] = useState("");
  const [marcadorActivo, setMarcadorActivo] = useState(false);

  const toggleMenu = () => {
    setMenuActivo(!menuActivo);
  };

  const mostrarToast = (mensaje) => {
    setToast(mensaje);

    setTimeout(() => {
      setToast("");
    }, 3000);
  };

  // Mantiene actualizados los datos del formulario cuando el usuario escribe o selecciona un archivo
  const cambiarDato = (evento) => {
    const { name, value, files } = evento.target;

    if (files && files.length > 0) {
      setArchivoNombre(files[0].name);
      setDatos({
        ...datos,
        archivoPrueba: files[0].name,
      });
      return;
    }

    setDatos({
      ...datos,
      [name]: value,
    });
  };

  // Guarda las coordenadas que se seleccionaron en el mapa
  const marcarUbicacion = () => {
    const latitud = (1.2136 + Math.random() * 0.03).toFixed(8);
    const longitud = (-77.2811 - Math.random() * 0.03).toFixed(8);

    setDatos({
      ...datos,
      latitud,
      longitud,
    });

    setMarcadorActivo(true);
  };

  const limpiarFormulario = () => {
    setDatos(datosIniciales);
    setArchivoNombre("");
    setMarcadorActivo(false);
  };

  const guardarBorrador = () => {
    localStorage.setItem("borrador_denuncia_react", JSON.stringify(datos));
    mostrarToast("💾 Borrador guardado exitosamente.");
  };

  // Antes de enviar la denuncia valida los datos de todos los campos principales
  const validarFormulario = () => {
    if (!datos.nombreCompleto.trim()) return "Debe ingresar el nombre completo.";
    if (!/^[0-9]{6,15}$/.test(datos.numeroDocumento)) return "El número de identificación debe contener solo números.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo)) return "El correo electrónico no tiene un formato válido.";
    if (!/^[0-9]{7,15}$/.test(datos.telefonoCelular)) return "El teléfono celular debe contener solo números.";
    if (!datos.fechaIncidente || !datos.horaIncidente) return "Debe ingresar fecha y hora del incidente.";
    if (!datos.lugarIncidente.trim()) return "Debe ingresar el lugar del incidente.";
    if (!datos.descripcionDetallada.trim()) return "Debe ingresar la descripción detallada.";
    return "";
  };

  // Envía la denuncia y genera un número de radicado
  const enviarDenuncia = async (evento) => {
    evento.preventDefault();

    const error = validarFormulario();

    if (error) {
      mostrarToast(error);
      return;
    }

    const respuesta = await registrarDenuncia(datos);

    if (!respuesta.ok) {
      mostrarToast(respuesta.mensaje);
      return;
    }

    mostrarToast(`Denuncia enviada correctamente. Radicado: ${respuesta.numeroRadicado}`);

    setTimeout(() => {
      onNavigate("panel");
    }, 2000);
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
          <a href="#" className="menu-selected" onClick={() => onNavigate("registro")}>
            Registro de Denuncias
          </a>

          <a href="#" onClick={() => onNavigate("consulta")}>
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
          / <span className="current-page">Registro de denuncias</span>
        </div>
      </nav>

      <main className="dashboard-container form-page-container">
        <h1>Registro de denuncias</h1>

        <form className="denuncia-form" onSubmit={enviarDenuncia}>
          <section className="form-section">
            <h2>Formulario de denuncia:</h2>

            <div className="form-grid-2-cols">
              <div className="form-group">
                <label htmlFor="nombreCompleto">Nombre completo:</label>
                <input
                  type="text"
                  id="nombreCompleto"
                  name="nombreCompleto"
                  value={datos.nombreCompleto}
                  onChange={cambiarDato}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="numeroDocumento">Tipo y número de identificación:</label>
                <div className="input-group-mixed">
                  <select
                    name="tipoDocumento"
                    id="tipoDocumento"
                    className="short-select"
                    value={datos.tipoDocumento}
                    onChange={cambiarDato}
                  >
                    <option value="Cédula de Ciudadanía">C.C</option>
                    <option value="Cédula de Extranjería">C.E</option>
                    <option value="Tarjeta de Identidad">T.I</option>
                  </select>

                  <input
                    type="text"
                    id="numeroDocumento"
                    name="numeroDocumento"
                    value={datos.numeroDocumento}
                    onChange={cambiarDato}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="correo">Correo electrónico:</label>
                <input
                  type="email"
                  id="correo"
                  name="correo"
                  value={datos.correo}
                  onChange={cambiarDato}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="telefonoCelular">Teléfono celular:</label>
                <input
                  type="tel"
                  id="telefonoCelular"
                  name="telefonoCelular"
                  value={datos.telefonoCelular}
                  onChange={cambiarDato}
                />
              </div>
            </div>
          </section>

          <section className="form-section">
            <h2>Detalles del incidente:</h2>

            <div className="form-group date-time-group">
              <label>Fecha y hora del incidente:</label>
              <div className="date-inputs">
                <input
                  type="date"
                  name="fechaIncidente"
                  value={datos.fechaIncidente}
                  onChange={cambiarDato}
                  required
                />

                <input
                  type="time"
                  name="horaIncidente"
                  value={datos.horaIncidente}
                  onChange={cambiarDato}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="lugarIncidente">Lugar del incidente:</label>
              <div className="location-input-group">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  id="lugarIncidente"
                  name="lugarIncidente"
                  placeholder="Ingrese la dirección"
                  value={datos.lugarIncidente}
                  onChange={cambiarDato}
                />
              </div>

              <MapaLeaflet
                latitud={datos.latitud}
                longitud={datos.longitud}
                onSeleccionar={(latitud, longitud) => {
                    setDatos({
                    ...datos,
                    latitud: latitud.toFixed(8),
                    longitud: longitud.toFixed(8),
                });
                setMarcadorActivo(true);
            }}
        />

              <small className="map-help">
                Haga clic en el mapa para marcar la ubicación exacta.
                {datos.latitud && datos.longitud
                  ? ` Latitud: ${datos.latitud} - Longitud: ${datos.longitud}`
                  : ""}
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="descripcionDetallada">Descripción detallada del incidente:</label>
              <textarea
                id="descripcionDetallada"
                name="descripcionDetallada"
                rows="6"
                value={datos.descripcionDetallada}
                onChange={cambiarDato}
                required
              ></textarea>
            </div>
          </section>

        {/* Esta es la sección para poder seleccionar y adjuntar los archivos de pruebas */}
          <section className="form-section">
            <h2>Adjuntar pruebas:</h2>

            <div className="file-select-group">
              <label htmlFor="archivoPrueba">Subir archivo:</label>

              <div className="file-input-wrapper">
                <span id="file-chosen-text">
                  {archivoNombre || "Selecciona uno para subir"}
                </span>

                <label htmlFor="archivoPrueba" className="btn-fake-upload">
                  Subir...
                </label>

                <input
                  type="file"
                  id="archivoPrueba"
                  name="archivoPrueba"
                  hidden
                  onChange={cambiarDato}
                />
              </div>
            </div>

            <div className="drop-zone">
              <div className="drop-zone-content">
                <img src="/imagenes/nube.png" alt="Arrastra y suelta aquí" className="nube" />
                <p>Arrastra y suelta aquí un archivo</p>
                <p className="dropped-file-name">
                  {archivoNombre ? `Archivo seleccionado: ${archivoNombre}` : ""}
                </p>
              </div>
            </div>
          </section>

          <div className="form-actions-container">
            <div className="buttons-group">
              <button type="button" className="btn-action btn-red" onClick={limpiarFormulario}>
                Limpiar formulario
              </button>

              <button type="button" className="btn-action btn-gray" onClick={guardarBorrador}>
                Guardar borrador
              </button>

              <button type="submit" className="btn-action btn-dark-blue">
                Enviar denuncia
              </button>
            </div>

            <a href="#" className="help-link-text">
              Ayuda...
            </a>
          </div>
        </form>
      </main>

      <div className={toast ? "toast show" : "toast"}>{toast}</div>
    </>
  );
}

export default RegistroDenuncias;