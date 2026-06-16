import { useEffect } from "react";

/*
  Componente para mostrar mensajes de éxito, error o información.
  El mensaje desaparece automáticamente después de unos segundos.
*/
function AlertaMensaje({ tipo = "info", mensaje, onClose }) {
  useEffect(() => {
    if (!mensaje) return;

    const temporizador = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(temporizador);
  }, [mensaje, onClose]);

  if (!mensaje) {
    return null;
  }

  return (
    <div className={`alerta alerta-${tipo}`}>
      <span>{mensaje}</span>
      <button type="button" onClick={onClose}>
        ×
      </button>
    </div>
  );
}

export default AlertaMensaje;