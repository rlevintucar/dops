import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import useInventory from "../hooks/useInventory";

function colorEstadoStock(estado) {
  switch (estado) {
    case "Crítico":
      return { background: "#ffebeb", color: "#c22", fontWeight: 700 };
    case "Medio":
      return { background: "#fff9ea", color: "#b98a19", fontWeight: 700 };
    case "Normal":
      return { background: "#f0fbfa", color: "#22a49a", fontWeight: 700 };
    case "Excelente":
      return { background: "#e5f9ec", color: "#46a85b", fontWeight: 700 };
    default:
      return {};
  }
}

function colorVidaUtil(dias) {
  const d = parseInt(dias.replace(/\D/g, ""), 10);
  if (isNaN(d)) return {};
  if (d < 100) return { color: "#48a" };
  if (d < 400) return { color: "#e1a100" };
  return { color: "#c22", fontWeight: 600, background: "#ffeded" };
}

function calcularEstadoStock(product) {
  if (product.stock <= product.stockMin) return "Crítico";
  if (product.stock <= product.stockMin + 2) return "Medio";
  if (product.stock >= (product.stockIdeal || 99999)) return "Excelente";
  return "Normal";
}

function calcularVidaUtil(fechaIngreso) {
  const inicio = new Date(fechaIngreso);
  const hoy = new Date();
  const diff = Math.floor((hoy - inicio) / (1000 * 60 * 60 * 24));
  return diff >= 0 ? `${diff} días` : "-";
}

function InventoryView() {
  const { branch } = useParams();
  const inventoryData = useInventory(branch);
  const navigate = useNavigate();
  const otherBranch = branch === "Apoquindo" ? "CDT" : "Apoquindo";

  const renderItems = (items) =>
    items.length === 0 ? (
      <tr>
        <td colSpan={9} style={{ color: "#889", textAlign: "center" }}>
          Sin productos en esta área
        </td>
      </tr>
    ) : (
      items.map((item) => {
        const estadoStock = calcularEstadoStock(item);
        const vidaUtil = item.categoria &&
          item.categoria.toLowerCase().includes("herramienta")
          ? calcularVidaUtil(item.fechaIngreso)
          : "-";
        return (
          <tr key={item.id}>
            <td>{item.nombre}</td>
            <td>{item.stock}</td>
            <td>{item.stockMin}</td>
            <td>{item.stockIdeal ?? "-"}</td>
            <td style={colorEstadoStock(estadoStock)}>
              {estadoStock}
            </td>
            <td>{item.categoria}</td>
            <td>{item.frecuenciaUso}</td>
            <td style={colorVidaUtil(vidaUtil)}>
              {vidaUtil}
            </td>
            <td>{item.fechaIngreso}</td>
          </tr>
        );
      })
    );

  return (
    <div className="app-bg" style={{ padding: "30px" }}>
      <div style={{ display: "flex", gap: "15px", alignItems: "center", marginBottom: 20 }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "#e0e4e8",
            fontWeight: 600,
            border: "none",
            borderRadius: 8,
            padding: "7px 19px",
            color: "#2a373c",
            cursor: "pointer",
            boxShadow: "0 1px 8px #dde2e760"
          }}
        >
          ← Volver
        </button>
        <span style={{ fontSize: 22, fontWeight: 600 }}>
          Inventario - {branch}
        </span>
        <button
          onClick={() => navigate(`/inventario/ver/${otherBranch}`)}
          style={{
            background: "#1987fa",
            color: "#fff",
            fontWeight: 600,
            border: "none",
            borderRadius: 8,
            padding: "7px 19px",
            marginLeft: "auto",
            cursor: "pointer",
            boxShadow: "0 1px 8px #dde2e744"
          }}
        >
          Cambiar a {otherBranch}
        </button>
      </div>
      {Object.keys(inventoryData).map((location) => (
        <div key={location}
          style={{
            background: "#fff",
            borderRadius: 12,
            marginBottom: 40,
            boxShadow: "0 2px 10px #e0e5ee12"
          }}>
          <h3 style={{
            padding: "10px 20px",
            borderBottom: "1px solid #dde"
          }}>{location}</h3>
          <table className="database-table inventory-table" style={{ width: "100%" }}>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Stock</th>
                <th>Stock min</th>
                <th>Stock ideal</th>
                <th>Estado</th>
                <th>Categoría</th>
                <th>Frecuencia uso</th>
                <th>Vida útil</th>
                <th>Ingreso</th>
              </tr>
            </thead>
            <tbody>{renderItems(inventoryData[location] || [])}</tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export default InventoryView;
