/*
  Campo de formulario reutilizable.
  Permite usar input, textarea y select sin repetir tanto HTML.
*/
function CampoFormulario({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder = "",
  required = false,
  options = [],
}) {
  return (
    <div className="campo-formulario">
      <label htmlFor={name}>
        {label}
        {required && <span className="requerido"> *</span>}
      </label>

      {type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          rows="5"
        />
      ) : type === "select" ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
        >
          <option value="">Seleccione una opción</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
        />
      )}
    </div>
  );
}

export default CampoFormulario;