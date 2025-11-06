import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const autosData = [
  {
    patente: "TPPR26",
    modelo: "Dongfeng E70",
    status: "tucar",
    ubicacion: "Apoquindo",
    subUbicacion: "disponible-entregable",
  },
  {
    patente: "TRKV92",
    modelo: "Dongfeng E70",
    status: "tucar",
    ubicacion: "Apoquindo",
    subUbicacion: "disponible-funcional",
  },
  // ... más datos ...
  {
    patente: "TPPJ16",
    modelo: "Dongfeng E70",
    status: "tucar",
    ubicacion: "CDT",
    subUbicacion: "espera",
  },
];

const statusOptions = ["tucar", "owner"];
const ubicacionOptions = ["Apoquindo", "CDT"];
const subUbicacionOptions = [
  "disponible-entregable",
  "disponible-funcional",
  "no-disponible",
  "uso-interno",
  "espera",
  "telemetría",
  "taller",
];

function DatabasePage({ user }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [data, setData] = useState(autosData);

  const initials = user
    .split(" ")
    .map((n) => n[0].toUpperCase())
    .join("")
    .slice(0, 2);

  const filteredData = data.filter((auto) =>
    auto.patente.toLowerCase().includes(search.toLowerCase())
  );

  const handleChange = (index, field, value) => {
    const newData = [...data];
    newData[index][field] = value;
    setData(newData);
  };

  return (
    <div className="app-bg">
      <header className="header-bar">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Volver
        </button>
        <div className="header-logo">Base de Datos de Autos</div>
        <div className="header-avatar">{initials}</div>
      </header>

      <div className="database-filters">
        <input
          className="database-input"
          placeholder="Filtrar por Patente..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="database-select">
          <option>Todo Status</option>
          {statusOptions.map((opt) => (
            <option key={opt}>{opt}</option>
          ))}
        </select>
        <select className="database-select">
          <option>Toda Ubicación</option>
          {ubicacionOptions.map((opt) => (
            <option key={opt}>{opt}</option>
          ))}
        </select>
        <select className="database-select">
          <option>Toda Sub-Ubicación</option>
          {subUbicacionOptions.map((opt) => (
            <option key={opt}>{opt}</option>
          ))}
        </select>
      </div>

      <table className="database-table">
        <thead>
          <tr>
            <th>Patente</th>
            <th>Modelo</th>
            <th>Status</th>
            <th>Ubicación</th>
            <th>Sub-Ubicación</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((auto, index) => (
            <tr key={auto.patente}>
              <td>{auto.patente.toUpperCase()}</td>
              <td>{auto.modelo}</td>
              <td>
                <select
                  className="database-select"
                  value={auto.status}
                  onChange={(e) => handleChange(index, "status", e.target.value)}
                >
                  {statusOptions.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </td>
              <td>
                <select
                  className="database-select"
                  value={auto.ubicacion}
                  onChange={(e) =>
                    handleChange(index, "ubicacion", e.target.value)
                  }
                >
                  {ubicacionOptions.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </td>
              <td>
                <select
                  className="database-select"
                  value={auto.subUbicacion}
                  onChange={(e) =>
                    handleChange(index, "subUbicacion", e.target.value)
                  }
                >
                  {subUbicacionOptions.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DatabasePage;
