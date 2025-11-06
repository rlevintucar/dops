import React, { useState } from "react";

const AREA_BY_BRANCH = {
  Apoquindo: ["Bodega", "Patio", "Asistencia"],
  CDT: ["Telemetria", "Taller", "Serviteca", "Patio"]
};

const mockInventory = {
  Apoquindo: {
    Bodega: [
      {
        id: 1,
        nombre: "Taladro inalámbrico",
        stock: 10,
        stockMin: 3,
        stockIdeal: 15,
        categoria: "herramienta",
        frecuenciaUso: "alta",
        fechaIngreso: "2024-02-10",
        tipo: "herramienta"
      }
    ],
    Patio: [
      {
        id: 3,
        nombre: "Baterías AA",
        stock: 8,
        stockMin: 10,
        stockIdeal: 20,
        categoria: "consumible",
        frecuenciaUso: "alta",
        fechaIngreso: "2023-11-15",
        tipo: "consumible"
      }
    ],
    Asistencia: [
      {
        id: 6,
        nombre: "Llave cruz",
        stock: 2,
        stockMin: 1,
        stockIdeal: 4,
        categoria: "herramienta",
        frecuenciaUso: "baja",
        fechaIngreso: "2020-04-01",
        tipo: "herramienta"
      }
    ]
  },
  CDT: {
    Telemetria: [
      {
        id: 4,
        nombre: "Sensor GPS",
        stock: 15,
        stockMin: 4,
        stockIdeal: 18,
        categoria: "equipamiento",
        frecuenciaUso: "media",
        fechaIngreso: "2024-02-20",
        tipo: "equipamiento"
      }
    ],
    Taller: [],
    Serviteca: [],
    Patio: []
  }
};

function calcularEstadoStock(product) {
  if (product.stock <= product.stockMin) return "Crítico";
  if (product.stock <= product.stockMin + 2) return "Medio";
  if (product.stock >= product.stockIdeal) return "Excelente";
  return "Normal";
}

function calcularVidaUtil(fechaIngreso) {
  const inicio = new Date(fechaIngreso);
  const hoy = new Date();
  const diff = Math.floor((hoy - inicio) / (1000 * 60 * 60 * 24)); // días
  return diff >= 0 ? `${diff} días` : "-";
}

function InventoryPage() {
  const [branch, setBranch] = useState("Apoquindo");

  return (
    <div className="app-bg" style={{ padding: '30px' }}>
      <h2 style={{ marginBottom: 20 }}>Inventario General</h2>
      <div style={{ marginBottom: 16, display: "flex", gap: 20 }}>
        <button
          className={branch === "Apoquindo" ? "selected-branch" : ""}
          onClick={() => setBranch("Apoquindo")}
        >
          Apoquindo
        </button>
        <button
          className={branch === "CDT" ? "selected-branch" : ""}
          onClick={() => setBranch("CDT")}
        >
          CDT
        </button>
      </div>

      {AREA_BY_BRANCH[branch].map(area => (
        <div
          key={area}
          style={{
            background: "#fff",
            borderRadius: 12,
            marginBottom: 30,
            boxShadow: "0 2px 10px #e0e5ee20"
          }}
        >
          <h3 style={{ padding: '14px 18px', borderBottom: "1px solid #dde" }}>
            {area}
          </h3>
          <table className="database-table" style={{ width: "100%" }}>
            <thead>
              <tr>
                <th>Producto</th>
                <th>Stock</th>
                <th>Stock min</th>
                <th>Stock ideal</th>
                <th>Estado</th>
                <th>Categoría</th>
                <th>Frecuencia</th>
                <th>Vida útil</th>
                <th>Ingreso</th>
              </tr>
            </thead>
            <tbody>
              {(mockInventory[branch][area] || []).length === 0 ? (
                <tr>
                  <td colSpan={9} style={{ color: "#88a" }}>
                    Sin productos en esta área
                  </td>
                </tr>
              ) : (
                mockInventory[branch][area].map(item => (
                  <tr key={item.id}>
                    <td>{item.nombre}</td>
                    <td>{item.stock}</td>
                    <td>{item.stockMin}</td>
                    <td>{item.stockIdeal}</td>
                    <td>{calcularEstadoStock(item)}</td>
                    <td>{item.categoria}</td>
                    <td>{item.frecuenciaUso}</td>
                    <td>
                      {item.tipo === "herramienta"
                        ? calcularVidaUtil(item.fechaIngreso)
                        : "-"}
                    </td>
                    <td>{item.fechaIngreso}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export default InventoryPage;
