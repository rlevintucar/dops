import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CATEGORIAS = [
  "Herramientas",
  "Luces",
  "Neumaticos",
  "Baterias",
  "Lavado",
  "Accesorios",
  "Otros NC"
];

function AddInventoryForm({ onSubmit }) {
  const [branch, setBranch] = useState("Apoquindo");
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [category, setCategory] = useState(CATEGORIAS[0]);
  const [stockMin, setStockMin] = useState("");
  const [stockIdeal, setStockIdeal] = useState("");
  const [origin, setOrigin] = useState("");
  const [entryDate, setEntryDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!productName || quantity <= 0 || !category || !origin) {
      alert("Por favor completa todos los campos correctamente.");
      return;
    }
    const newItem = {
      branch,
      productName,
      quantity: Number(quantity),
      category,
      stockMin: Number(stockMin),
      stockIdeal: Number(stockIdeal),
      origin,
      entryDate,
    };
    if (onSubmit) {
      onSubmit(newItem);
    } else {
      alert("Producto agregado (simulación).");
    }
    setProductName("");
    setQuantity("");
    setCategory(CATEGORIAS[0]);
    setStockMin("");
    setStockIdeal("");
    setOrigin("");
    setEntryDate(new Date().toISOString().split("T")[0]);
  };

  return (
    <div className="add-inventory-bg">
      <form onSubmit={handleSubmit} className="form-container">
        <h2 style={{ marginBottom: 20 }}>Añadir Inventario</h2>

        <label>
          ¿Dónde quieres enviar el stock?
          <select value={branch} onChange={(e) => setBranch(e.target.value)} required>
            <option value="Apoquindo">Apoquindo</option>
            <option value="CDT">CDT</option>
          </select>
        </label>

        <label>
          Nombre del producto
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            required
            placeholder="Ej: Taladro, Sensor, etc."
          />
        </label>

        <label>
          Cantidad
          <input
            type="number"
            value={quantity}
            min={1}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />
        </label>

        <label>
          Categoría
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            {CATEGORIAS.map((cat) => (
              <option value={cat} key={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label>
          Stock mínimo
          <input
            type="number"
            value={stockMin}
            min={0}
            onChange={(e) => setStockMin(e.target.value)}
            required
          />
        </label>

        <label>
          Stock ideal
          <input
            type="number"
            value={stockIdeal}
            min={0}
            onChange={(e) => setStockIdeal(e.target.value)}
            required
          />
        </label>

        <label>
          ¿De dónde proviene?
          <input
            type="text"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            required
            placeholder="Ej: Proveedor, centro, etc."
          />
        </label>

        <label>
          Fecha de ingreso/inicio uso
          <input
            type="date"
            value={entryDate}
            onChange={(e) => setEntryDate(e.target.value)}
            required
          />
        </label>

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 25 }}>
          <button
            type="button"
            onClick={() => navigate(-1)}
            style={{
              background: "#888",
              color: "#fff",
              padding: "8px 24px",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Volver
          </button>

          <button
            type="submit"
            style={{
              background: "#1987fa",
              color: "#fff",
              padding: "8px 24px",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Añadir Producto
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddInventoryForm;
