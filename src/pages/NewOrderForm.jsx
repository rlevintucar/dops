import React, { useState } from "react";

const SUCURSALES = ["Apoquindo", "CDT"];
const AREAS = {
  Apoquindo: ["Bodega", "Patio", "Asistencia"],
  CDT: ["Telemetria", "Taller", "Serviteca", "Patio"]
};

function NewOrderForm({ initialBranch = "Apoquindo", onCancel, onCreate }) {
  const [branch, setBranch] = useState(initialBranch);
  const [area, setArea] = useState(AREAS[initialBranch][0]);
  const [productos, setProductos] = useState([{ nombre: "", cantidad: 1 }]);
  const [targetEmail, setTargetEmail] = useState("compras@dops.cl");

  const handleBranchChange = (e) => {
    const value = e.target.value;
    setBranch(value);
    setArea(AREAS[value][0]);
  };

  const handleProductChange = (idx, key, value) => {
    setProductos(prev => prev.map((prod, i) =>
      i === idx ? { ...prod, [key]: value } : prod
    ));
  };

  const handleAddProduct = () => {
    setProductos(prev => [...prev, { nombre: "", cantidad: 1 }]);
  };

  const handleRemoveProduct = (idx) => {
    if (productos.length === 1) return;
    setProductos(prev => prev.filter((_, i) => i !== idx));
  };

  const isFormValid = () => (
    targetEmail &&
    branch &&
    area &&
    productos.every(p => p.nombre.trim() && Number(p.cantidad) > 0)
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid()) {
      alert("Completa todos los datos correctamente");
      return;
    }
    const newOrder = {
      id: `OC-${Date.now()}`,
      productos,
      sucursalDestino: branch,
      areaDestino: area,
      correoDestino: targetEmail,
      estado: "Solicitado",
      fechaCreacion: new Date().toISOString().slice(0, 10),
      responsableRecepcion: "",
      fechaRecepcion: "",
      fechaEntrega: "",
      fechaFinalizacion: ""
    };
    if (onCreate) onCreate(newOrder);
  };

  const handleSendEmail = () => {
    if (!isFormValid()) {
      alert("Completa todos los datos antes de enviar por correo.");
      return;
    }
    // Aquí podrías acceder a tu backend o API para enviar por correo real
    alert(
      `Simulando envío a ${targetEmail}:\n\nProductos:\n${productos
        .map(
          (p, i) =>
            `${i + 1}. ${p.nombre} x${p.cantidad}`
        )
        .join("\n")
      }`
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex", flexDirection: "column", gap: 20, maxWidth: 420, margin: "0 auto"
      }}
    >
      <h3 style={{ textAlign: "center", fontWeight: 700, fontSize: 21, marginTop: 0 }}>
        Generar nueva orden de compra
      </h3>
      <label>
        Correo destino
        <input
          type="email"
          value={targetEmail}
          onChange={e => setTargetEmail(e.target.value)}
          required
          style={{ width: "100%", borderRadius: 10, padding: 8, border: "1px solid #ccc" }}
        />
      </label>
      <div style={{ display: "flex", gap: 14 }}>
        <label style={{ flex: 1 }}>
          Sucursal destino
          <select
            value={branch}
            onChange={handleBranchChange}
            style={{ width: "100%", borderRadius: 10, padding: 8 }}
          >
            {SUCURSALES.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
        <label style={{ flex: 1 }}>
          Área destino
          <select
            value={area}
            onChange={e => setArea(e.target.value)}
            style={{ width: "100%", borderRadius: 10, padding: 8 }}
          >
            {(AREAS[branch] || []).map(a => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </label>
      </div>
      <div style={{ background: "#f9fcff", borderRadius: 12, boxShadow: "0 1px 6px #e9f2fe", padding: 16 }}>
        <div style={{ fontWeight: 600, marginBottom: 6 }}>Productos solicitados:</div>
        {productos.map((prod, idx) => (
          <div key={idx} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 9 }}>
            <input
              placeholder="Nombre del producto"
              style={{ flex: 2, borderRadius: 7, padding: 7, border: "1px solid #ddd" }}
              value={prod.nombre}
              onChange={e => handleProductChange(idx, "nombre", e.target.value)}
              required
            />
            <input
              type="number"
              min="1"
              style={{ width: 60, borderRadius: 7, padding: 7, border: "1px solid #ddd" }}
              value={prod.cantidad}
              onChange={e => handleProductChange(idx, "cantidad", e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => handleRemoveProduct(idx)}
              disabled={productos.length === 1}
              style={{
                background: "#f7b5b5",
                color: "#a43d3d",
                fontWeight: 700,
                border: "none",
                borderRadius: 7,
                padding: "4px 9px",
                cursor: "pointer"
              }}
            >–</button>
          </div>
        ))}
        <div style={{ marginTop: 10 }}>
          <button
            type="button"
            onClick={handleAddProduct}
            style={{
              background: "#37bfb8",
              color: "#fff",
              fontWeight: 700,
              border: "none",
              borderRadius: 7,
              padding: "6px 15px",
              cursor: "pointer"
            }}
          >+ Agregar producto</button>
        </div>
      </div>
      <div style={{
        display: "flex", justifyContent: "space-between", marginTop: 12, gap: 12
      }}>
        <button
          type="button"
          onClick={onCancel}
          style={{
            background: "#eee",
            color: "#666",
            border: "none",
            borderRadius: 9,
            fontWeight: 700,
            padding: "9px 28px"
          }}
        >Volver</button>
        <button
          type="button"
          onClick={handleSendEmail}
          style={{
            background: "#f6af42",
            color: "#fff",
            borderRadius: 9,
            fontWeight: 700,
            padding: "9px 24px"
          }}
        >
          Enviar por email
        </button>
        <button
          type="submit"
          style={{
            background: "#2690d0",
            color: "#fff",
            borderRadius: 9,
            fontWeight: 700,
            padding: "9px 24px"
          }}
        >Crear Orden</button>
      </div>
    </form>
  );
}

export default NewOrderForm;
