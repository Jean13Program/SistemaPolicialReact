/*
  Componente visual para la ubicación del incidente.
  Para esta evidencia front-end se genera una ubicación aproximada de prueba.
*/
function MapaUbicacion({ lugar, latitud, longitud, onGenerarUbicacion }) {
  return (
    <section className="mapa-contenedor">
      <div className="mapa-info">
        <h3>Ubicación del incidente</h3>
        <p>
          Dirección registrada:{" "}
          <strong>{lugar || "Aún no se ha ingresado dirección"}</strong>
        </p>

        <div className="coordenadas">
          <span>Latitud: {latitud || "Sin asignar"}</span>
          <span>Longitud: {longitud || "Sin asignar"}</span>
        </div>

        <button type="button" className="boton-secundario" onClick={onGenerarUbicacion}>
          Generar ubicación aproximada
        </button>
      </div>

      <div className="mapa-visual">
        <div className="marcador-mapa">📍</div>
      </div>
    </section>
  );
}

export default MapaUbicacion;