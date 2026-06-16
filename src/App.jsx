import { useState } from "react";
import PanelCiudadano from "./pages/PanelCiudadano";
import RegistroDenuncias from "./pages/RegistroDenuncias";
import ConsultaDenuncias from "./pages/ConsultaDenuncias";
import "./styles.css";

// Se encarga de la navegación principal del usuario entre el panel ciudadano, el modulo registro denuncia y el modulo consulta.
function App() {
  const [vistaActual, setVistaActual] = useState("panel");

  // Dependiendo de la vista se muestra el componente correspondiente
  if (vistaActual === "registro") {
    return <RegistroDenuncias onNavigate={setVistaActual} />;
  }

  if (vistaActual === "consulta") {
    return <ConsultaDenuncias onNavigate={setVistaActual} />;
  }

  return <PanelCiudadano onNavigate={setVistaActual} />;
}

export default App;