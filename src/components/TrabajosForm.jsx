import React from "react";

function TrabajoForm({
  sucursal,
  area,
  patente,
  setPatente,
  productos,
  cambiarProducto,
  agregarProducto,
  quitarProducto,
  responsable,
  setResponsable,
  visible,
  onCancel,
  onSubmit
}) {
  if (!visible) return null;

  const modalOverlayStyle = {
    position: "fixed",
    zIndex: 120,
    top: 0, left: 0, right: 0, bottom: 0,
    background: "rgba(60,80,160,0.08)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  };

  const modalContentStyle = {
    background: "#fff",
    borderRadius: 20,
    padding: "40px 28px 30px 28px",
    minWidth: 310,
    maxWidth: 420,
    width: "93vw",
    boxShadow: "0 12px 40px #b6c2e075",
    textAlign: "center",
    fontFamily: "system-ui, Arial, sans-serif",
    position: "relative"
  };

  const volverButtonStyle = {
    position: "absolute",
    top: 22,
    left: 20,
    background: "#f0f2fa",
    color: "#2271d4",
    borderRadius: 10,
    border: "none",
    fontWeight: 700,
    fontSize: 15,
    cursor: "pointer",
    padding: "7px 18px"
  };

  const labelStyle = {
    textAlign: "left", fontWeight: 600, color: "#34425c", fontSize: 15
  };

  const inputStyle = {
    width: "100%",
    padding: 10,
    borderRadius: 8,
    border: "1px solid #c6d8eb",
    margin: "8px 0 20px 0",
    fontSize: 15,
    background: "#f7fbff"
  };

  const addBtn = {
    background: "linear-gradient(90deg, #4abe82 10%, #42e6b8 120%)",
    color: "#fff",
    borderRadius: 9,
    border: "none",
    padding: "11px 20px",
    fontWeight: 700,
    fontSize: 16,
    margin: "7px 0 5px 0",
    cursor: "pointer",
    width: "100%",
    boxShadow: "0 3px 10px #d1fbe4a0"
  };

  const removeBtn = {
    background: "#fee",
    color: "#b22",
    borderRadius: 9,
    border: "none",
    fontWeight: 650,
    fontSize: 16,
    padding: "6px 14px",
    marginLeft: 4,
    cursor: "pointer"
  };

  const sliderBtnStyle = {
    background: "linear-gradient(90deg, #4abe38 10%, #42e668 120%)",
    color: "#fff",
    border: "none",
    borderRadius: 13,
    fontWeight: 800,
    fontSize: 19,
    width: "98%",
    margin: "24px auto 0 auto",
    display: "block",
    boxShadow: "0 4px 14px #98e8c9a1",
    padding: "15px 0",
    letterSpacing: 0.5,
    transition: "background 0.2s, box-shadow 0.2s",
    cursor: "pointer"
  };

  return (
    <div style={modalOverlayStyle}>
      <form
        style={modalContentStyle}
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
      >
        <button type="button" onClick={onCancel} style={volverButtonStyle}>← Volver</button>
        <h2 style={{ fontWeight: 800, fontSize: 22, marginBottom: 26, color: "#1a375c" }}>
          Nuevo trabajo<br />
          <span style={{ fontWeight: 500, fontSize: 15, color: "#3394ca" }}>
            {sucursal} {area && <>- {area}</>}
          </span>
        </h2>

        <div style={labelStyle}>Patente:</div>
        <input
          type="text"
          value={patente}
          onChange={(e) => setPatente(e.target.value)}
          placeholder="Ej: TTZK65"
          style={inputStyle}
        />

        <div style={labelStyle}>Productos consumidos:</div>
        {productos.map((prod, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 9 }}>
            <input
              placeholder="Producto"
              value={prod.nombre}
              onChange={(e) => cambiarProducto(i, "nombre", e.target.value)}
              style={{ ...inputStyle, margin: 0, flex: 2 }}
            />
            <input
              type="number"
              min="1"
              value={prod.cantidad}
              onChange={(e) => cambiarProducto(i, "cantidad", Number(e.target.value))}
              style={{ ...inputStyle, margin: 0, width: 85, flex: 1 }}
            />
            <button
              type="button"
              onClick={() => quitarProducto(i)}
              disabled={productos.length === 1}
              style={removeBtn}
              title="Quitar producto"
            >-</button>
          </div>
        ))}
        <button type="button" style={addBtn} onClick={agregarProducto}>
          + Agregar producto
        </button>

        <div style={labelStyle}>Responsable:</div>
        <input
          type="text"
          value={responsable}
          readOnly
          style={{ ...inputStyle, background: "#f3f9ff" }}
        />

        <button
          type="submit"
          style={sliderBtnStyle}
        >
          Finalizar trabajo
        </button>
      </form>
    </div>
  );
}

export default TrabajoForm;
