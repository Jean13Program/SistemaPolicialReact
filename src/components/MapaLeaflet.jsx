import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Recibe el clic del usuario sobre el mapa y consigue las coordenadas
function SelectorUbicacion({ posicion, onSeleccionar }) {
  useMapEvents({
    click(evento) {
      onSeleccionar(evento.latlng.lat, evento.latlng.lng);
    },
  });

  return posicion ? <Marker position={posicion} /> : null;
}

// Aqui muestra el mapa interactivo para poder seleccionar la ubicación del incidente
function MapaLeaflet({ latitud, longitud, onSeleccionar }) {
  const posicion =
    latitud && longitud ? [Number(latitud), Number(longitud)] : null;

  return (
    <div id="map-container">
      <MapContainer
        center={posicion || [1.2136, -77.2811]}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <SelectorUbicacion posicion={posicion} onSeleccionar={onSeleccionar} />
      </MapContainer>
    </div>
  );
}

export default MapaLeaflet;