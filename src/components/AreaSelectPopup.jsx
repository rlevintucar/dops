import React from "react";

// Reutilizable para selección de sucursal, área, etc
function AreaSelectPopup({
  title = "Selecciona una opción",
  options = [],
  onSelect,
  onBack, // función para volver, obligatorio
  visible = true, // puedes controlar visibilidad exterior
}) {
  if (!visible) return null;

  const modalOverlayStyle = {
    position: "fixed",
    zIndex: 100,
    top: 0, left: 0, right: 0, bottom: 0,
    background: "rgba(60,80,160,0.09)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const modalContentStyle = {
    background: "#fff",
    borderRadius: 20,
    padding: "36px 26px 26px 26px",
    minWidth: 320,
    maxWidth: 380,
    width: "92vw",
    boxShadow: "0 8px 50px #b6c2e060",
    textAlign: "center",
    position: "relative",
    fontFamily: "system-ui, Arial, sans-serif"
  };

  const mainTitleStyle = {
    fontWeight: 800,
    fontSize: 21,
    color: "#1a375c",
    marginBottom: 24
  };

  const buttonStyle = {
    display: "block",
    width: "100%",
    padding: "15px 0",
    margin: "10px 0",
    background: "linear-gradient(90deg,#4383ff 30%, #98e8ff 120%)",
    color: "#fff",
    border: "none",
    borderRadius: 14,
    fontWeight: 800,
    fontSize: 17,
    letterSpacing: 0.5,
    boxShadow: "0 3px 9px #ccd4f1a0",
    transition: "0.19s background",
    cursor: "pointer"
  };

  const backButtonStyle = {
    marginTop: 26,
    width: "74%",
    background: "#edf1fa",
    color: "#2662aa",
    border: "none",
    borderRadius: 11,
    fontWeight: 700,
    fontSize: 15,
    letterSpacing: 0.1,
    padding: "11px 0",
    transition: "0.19s background",
    cursor: "pointer"
  };

  return (
    <div style={modalOverlayStyle}>
      <div style={modalContentStyle}>
        <div style={mainTitleStyle}>{title}</div>
        {options.map(opt => (
          <button
            key={opt}
            style={buttonStyle}
            onClick={() => onSelect(opt)}
            onMouseOver={e => e.currentTarget.style.background="#3b6ecb"}
            onMouseOut={e => e.currentTarget.style.background="linear-gradient(90deg,#4383ff 30%, #98e8ff 120%)"}
          >
            {opt}
          </button>
        ))}
        <button
          style={backButtonStyle}
          onClick={onBack}
        >
          ← Volver
        </button>
      </div>
    </div>
  );
}

export default AreaSelectPopup;
