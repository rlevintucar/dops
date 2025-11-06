import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function HomePage({ user, onLogout }) {
  const [showAutosPopup, setShowAutosPopup] = useState(false);
  const [showInventoryPopup, setShowInventoryPopup] = useState(false);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("darkMode") === "true"
  );
  const navigate = useNavigate();

  const initials = user
    .split(" ")
    .map((n) => n[0].toUpperCase())
    .join("")
    .slice(0, 2);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      localStorage.setItem("darkMode", !prev);
      return !prev;
    });
  };

  // Autos popup navigation
  const goToApoquindo = () => {
    setShowAutosPopup(false);
    navigate("/apoquindo");
  };

  const goToCDT = () => {
    setShowAutosPopup(false);
    navigate("/cdt");
  };

  const goToDatabase = () => {
    setShowAutosPopup(false);
    navigate("/base-de-datos");
  };

  // Inventario popup navigation
  const goToInventoryApoquindo = () => {
    setShowInventoryPopup(false);
    navigate("/inventario/ver/Apoquindo");
  };

  const goToInventoryCDT = () => {
    setShowInventoryPopup(false);
    navigate("/inventario/ver/CDT");
  };

  const goToAddInventory = () => {
    setShowInventoryPopup(false);
    navigate("/inventario/añadir");
  };

  // Compras navigation
  const goToCompras = () => {
    setShowInventoryPopup(false);
    navigate("/compras");
  };

  // Trabajos navigation
  const goToTrabajos = () => {
    navigate("/trabajos");
  };

  const cards = [
    {
      color: "red",
      icon: "🚗",
      title: "Autos",
      click: () => setShowAutosPopup(true),
    },
    {
      color: "blue",
      icon: "📦",
      title: "Inventario",
      click: () => setShowInventoryPopup(true),
    },
    {
      color: "green",
      icon: "🛠️",
      title: "Trabajos",
      click: () => navigate("/trabajos"),
    },
    {
      color: "orange",
      icon: "🛒",
      title: "Compras",
      click: goToCompras,
    },
  ];

  return (
    <div className={darkMode ? "dark app-bg" : "app-bg"}>
      {/* Header */}
      <header className="header-bar">
        <div className="header-logo">DOPS</div>
        <div className="header-user">
          <span
            style={{
              marginRight: 8,
              fontSize: 23,
              verticalAlign: "middle",
              color: darkMode ? "#ffd644" : "#888",
              userSelect: "none",
            }}
          >
            🌞
          </span>
          <label
            className="toggle-switch"
            title="Modo Oscuro/Claro"
            style={{ marginRight: 16 }}
          >
            <input type="checkbox" checked={darkMode} onChange={toggleDarkMode} />
            <span className="toggle-slider"></span>
          </label>
          <span
            style={{
              marginRight: 20,
              fontSize: 23,
              verticalAlign: "middle",
              color: darkMode ? "#bbb" : "#232e47",
              userSelect: "none",
            }}
          >
            🌙
          </span>
          <div className="header-avatar">{initials}</div>
          <button className="header-button" onClick={onLogout}>
            Cerrar Sesión
          </button>
        </div>
      </header>

      {/* Cards grid */}
      <div className="home-grid">
        {cards.map((card) => (
          <div
            key={card.title}
            className={`home-card ${card.color}`}
            onClick={card.click}
          >
            <div className="home-card-icon">{card.icon}</div>
            <div className="home-card-title">{card.title}</div>
          </div>
        ))}
      </div>

      {/* Popup Autos */}
      {showAutosPopup && (
        <div className="popup-overlay" onClick={() => setShowAutosPopup(false)}>
          <div className="popup-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="popup-modal-close"
              onClick={() => setShowAutosPopup(false)}
            >
              ×
            </button>
            <div className="popup-modal-icon" style={{ fontSize: "30px" }}>
              🚗
            </div>
            <div className="popup-modal-title">¿Qué autos quieres ver?</div>
            <div className="popup-modal-subtitle">
              Selecciona una sucursal para continuar.
            </div>
            <div className="popup-modal-buttons">
              <button className="popup-modal-btn-red" onClick={goToApoquindo}>
                Apoquindo
              </button>
              <button className="popup-modal-btn-gray" onClick={goToCDT}>
                CDT
              </button>
            </div>
            <span className="popup-link" onClick={goToDatabase}>
              ir a base de datos
            </span>
          </div>
        </div>
      )}

      {/* Popup Inventario */}
      {showInventoryPopup && (
        <div className="popup-overlay" onClick={() => setShowInventoryPopup(false)}>
          <div className="popup-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="popup-modal-close"
              onClick={() => setShowInventoryPopup(false)}
            >
              ×
            </button>
            <div className="popup-modal-title">Inventario</div>
            <div className="popup-modal-buttons">
              <button onClick={goToInventoryApoquindo}>Ver inventario Apoquindo</button>
              <button onClick={goToInventoryCDT}>Ver inventario CDT</button>
              <button onClick={goToAddInventory}>Añadir inventario</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HomePage;
