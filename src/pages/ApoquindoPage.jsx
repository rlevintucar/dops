import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ApoquindoPage({ user }) {
  const navigate = useNavigate();

  // Dummy datos para conteos, reemplázalos con datos reales
  const estadoAutos = [
    { title: "Disponible (Entregable)", count: 2, color: "green" },
    { title: "Disponible (Funcional)", count: 2, color: "blue" },
    { title: "No Disponible", count: 3, color: "red" },
    { title: "Uso Interno", count: 1, color: "orange" },
  ];

  const totalAutos = estadoAutos.reduce((sum, e) => sum + e.count, 0);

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
        <div className="header-logo">Autos - Apoquindo</div>
        <div className="header-avatar">{initials}</div>
      </header>

      {/* Barra de búsqueda */}
      <div className="section-search">
        <input
          className="section-search-input"
          type="text"
          placeholder="Buscar patente en Apoquindo..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="section-search-btn">Buscar</button>
      </div>

      {/* Total autos */}
      <div className="section-total">
        Total: <span style={{ color: "#1987fa", fontWeight: 700 }}>{totalAutos}</span>
      </div>

      {/* Cards 2x2 para estados */}
      <div className="section-grid">
        {estadoAutos.map((e) => (
          <div className={`status-card ${e.color}`} key={e.title}>
            <div style={{ fontSize: 38, fontWeight: 700, marginBottom: 9 }}>
              {e.count}
            </div>
            <div style={{ fontSize: 21, fontWeight: 600 }}>{e.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ApoquindoPage;
