import React, { useState } from "react";

function HistorialDeTrabajo({ trabajos, visible, onBack }) {
  const [expanded, setExpanded] = useState(null);

  if (!visible) return null;

  const overlayStyle = {
    position: "fixed",
    zIndex: 100,
    top: 0, left: 0, right: 0, bottom: 0,
    background: "rgba(60,80,160,0.09)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  };

  const contentStyle = {
    background: "#fff",
    borderRadius: 22,
    padding: 30,
    boxShadow: "0 14px 60px #b6c2e079",
    width: "96vw",
    maxWidth: 520,
    minWidth: 305,
    minHeight: 320,
    position: "relative",
    fontFamily: "system-ui, Arial, sans-serif"
  };

  const titleStyle = {
    fontWeight: 900,
    fontSize: 24,
    color: "#232e47",
    textAlign: "center",
    marginBottom: 20
  };

  const cardStyle = {
    borderRadius: 16,
    background: "#f7fafd",
    boxShadow: "0 1px 8px #dee7f955",
    marginBottom: 16,
    padding: "14px 19px",
    cursor: "pointer",
    transition: "background 0.19s"
  };

  const detailsStyle = {
    background: "#f0f4fc",
    borderRadius: 12,
    marginTop: 9,
    padding: 10,
    fontSize: 15
  };

  const volverStyle = {
    width: "90%",
    background: "#edf1fa",
    color: "#2662aa",
    border: "none",
    borderRadius: 13,
    fontWeight: 700,
    fontSize: 16,
    padding: "15px 0",
    margin: "24px 5% 0 5%",
    cursor: "pointer"
  };

  return (
    <div style={overlayStyle}>
      <div style={contentStyle}>
        <div style={titleStyle}>Historial de trabajos</div>
        {(!trabajos || trabajos.length === 0) ? (
          <div style={{ color: "#8fa0bd", textAlign: "center", fontSize: 16, margin: "40px 0" }}>
            No hay trabajos registrados aún.
          </div>
        ) : (
          trabajos.map((t) => (
            <div
              key={t.id}
              style={{
                ...cardStyle,
                background: expanded === t.id ? "#e4f6fe" : cardStyle.background
              }}
              onClick={() => setExpanded(expanded === t.id ? null : t.id)}
            >
              <div style={{ fontWeight: 700, color: "#2876cd", fontSize: 18 }}>
                {t.sucursal}{t.area ? ` - ${t.area}` : ""} &middot; Patente: {t.patente}
              </div>
              <div style={{ color: "#444", fontSize: 14, marginTop: 1 }}>
                {t.fecha} &bull; Responsable: <span style={{ color: "#2a7a8c" }}>{t.responsable}</span>
              </div>
              {expanded === t.id && (
                <div style={detailsStyle}>
                  <div>
                    <span style={{ fontWeight: 600 }}>Productos usados:</span>
                    <ul style={{ margin: "6px 0 0 0", paddingLeft: 18 }}>
                      {t.productos.map((p, i) => (
                        <li key={i} style={{ color: "#256290" }}>
                          {p.nombre} <span style={{ color: "#578038" }}>(x{p.cantidad})</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <span style={{ fontWeight: 600 }}>Observaciones: </span>
                    <span style={{ color: "#6a7f92" }}>{t.observaciones || "-"}</span>
                  </div>
                  <div style={{ marginTop: 6, fontSize: 15 }}>
                    <span style={{ fontWeight: 600 }}>Finalizado: </span>
                    {t.finalizado ? (
                      <span style={{ color: "#31b050" }}>Sí</span>
                    ) : (
                      <span style={{ color: "#d86b54" }}>No</span>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
        <button style={volverStyle} onClick={onBack}>
          ← Volver
        </button>
      </div>
    </div>
  );
}

export default HistorialDeTrabajo;
