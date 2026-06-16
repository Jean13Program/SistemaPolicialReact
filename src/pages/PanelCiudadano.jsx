import HeaderCiudadano from "../components/HeaderCiudadano";

// Muestra todo el panel del ciudadano con los modulos disponibles
function PanelCiudadano({ onNavigate }) {
  return (
    <>
      <HeaderCiudadano onNavigate={onNavigate} />

      <nav className="breadcrumb-bar">
        <div className="container">
          <a href="#" className="current-page">
            Inicio
          </a>
        </div>
      </nav>

      <main className="dashboard-container">
        <div className="welcome-section">
          <h1>Panel del Ciudadano</h1>
          <p className="welcome-text">
            Bienvenido al sistema de gestión policial
            <img src="/imagenes/mano.gif" alt="Saludo" className="waving-hand" />
          </p>
        </div>

        {/* Estas son las tarjetas de navegación que llevan hacia los módulos construidos */}
        <div className="cards-grid">
            <a href="#" className="card-menu" onClick={() => onNavigate("registro")}>
                <div className="card-icon">
                <img src="/imagenes/denuncia2.png" alt="Icono Denuncia" />
                </div>

                <h3>Registro de Denuncias</h3>
            </a>

            <a href="#" className="card-menu" onClick={() => onNavigate("consulta")}>
                <div className="card-icon">
                    <img src="/imagenes/consulta.png" alt="Icono Consulta" />
                </div>
                <h3>Consulta del estado de denuncias</h3>
            </a>
        </div>
      </main>
    </>
  );
}

export default PanelCiudadano;