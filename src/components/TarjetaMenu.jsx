/*
  Tarjeta reutilizable para mostrar opciones del panel ciudadano.
  Se usa para acceder al registro y a la consulta de denuncias.
*/
function TarjetaMenu({ icono, titulo, descripcion, textoBoton, onClick }) {
  return (
    <article className="tarjeta-menu" onClick={onClick}>
      <div className="tarjeta-icono">{icono}</div>
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
      <button type="button">{textoBoton}</button>
    </article>
  );
}

export default TarjetaMenu;