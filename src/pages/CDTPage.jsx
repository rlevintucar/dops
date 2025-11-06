import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CDTPage({ user }) {
  const navigate = useNavigate();

  // Datos dummy para estados y conteos
  const estadoAutosCDT = [
    { title: "Espera", count: 2, color: "purple" },
    { title: "Telemetría", count: 2, color: "blue" },
    { title: "Taller", count: 2, color: "red" },
    { title: "Serviteca", count: 1, color: "purple" },
    { title: "Branding", count: 1, color: "orange" },
    { title: "Disponible", count: 2, color: "green" },
  ];

  const totalAutos = estadoAutosCDT.reduce((sum, e) => sum + e.count, 0);

  const [search, setSearch] = useState("");

  const initials = user
    .split(" ")
    .map((n) => n[0].toUpperCase())
    .join("")
    .slice(0, 2);

  return (
    <div className="app-bg">
      {/* Header */}
      <header className="header-bar">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Volver
        </button>
        <div className="header-logo">Autos - CDT</div>
        <div className="header-avatar">{initials}</div>
      </header>

      {/* Barra de búsqueda */}
      <div className="section-search">
        <input
          className="section-search-input"
          type="text"
          placeholder="Buscar patente en CDT..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="section-search-btn">Buscar</button>
      </div>

      {/* Total autos */}
      <div className="section-total">
        Total: <span style={{ color: "#1987fa", fontWeight: 700 }}>{totalAutos}</span>
      </div>

      {/* Cards con estados */}
      <div className="section-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        {estadoAutosCDT.map((e) => (
          <div className={`status-card ${e.color}`} key={e.title}>
            <div style={{ fontSize: 38, fontWeight: 700, marginBottom: 9 }}>{e.count}</div>
            <div style={{ fontSize: 21, fontWeight: 600 }}>{e.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CDTPage;
