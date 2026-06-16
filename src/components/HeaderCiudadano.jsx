// Este es un encabezado que es reutilizable para las demas pantallas del ciudadano.
function HeaderCiudadano({ onNavigate, mostrarMenu = false, onToggleMenu }) {
  return (
    <header className="dashboard-header">
      
      {/* Si en la pantalla se requiere el menú lateral se mostrara el botón de menú */}
      {mostrarMenu ? (
        <div className="header-left-container">
          <span className="menu-hamburger-icon" onClick={onToggleMenu}>
            ☰
          </span>

          <div className="user-info">
            <span className="user-label">Usuario:</span>
            <span className="user-name"> Nombre de Usuario</span>
          </div>
        </div>
      ) : (
        <div className="header-left-section">
          <div className="user-info">
            <span className="user-label">Usuario:</span>
            <span className="user-name"> Nombre de Usuario</span>
          </div>

          <a href="#" className="logout-link" onClick={() => onNavigate("panel")}>
            Cerrar sesión
          </a>
        </div>
      )}

      <div className="header-logo-container">
        <img
          src="/imagenes/WhatsApp Image 2025-12-21 at 7.44.05 PM.jpeg"
          alt="Gestión Policial"
          className="mini-logo"
        />
      </div>
    </header>
  );
}

export default HeaderCiudadano;