import React, { useState } from "react";
import useTrabajos from "../hooks/useTrabajos";
import useInventory from "../hooks/useInventory";

import AreaSelectPopup from "../components/AreaSelectPopup";
import TrabajoForm from "../components/TrabajosForm";
import HistorialDeTrabajo from "../components/HistorialTrabajos";

const SUCURSALES = ["Apoquindo", "CDT"];
const AREAS = {
  CDT: ["Telemetria", "Patio", "Serviteca", "Taller"]
};

function TrabajosPage({ user }) {
  const [modal, setModal] = useState("bienvenida"); // "bienvenida", "sucursal", "area", "acciones", "form", "historial"
  const [sucursal, setSucursal] = useState(null);
  const [area, setArea] = useState(null);

  const [patente, setPatente] = useState("");
  const [productos, setProductos] = useState([{ nombre: "", cantidad: 1 }]);
  const [responsable, setResponsable] = useState(user || "");

  const { trabajos, addTrabajo } = useTrabajos(sucursal);
  const { aumentarStock } = useInventory(sucursal);

  const cambiarProducto = (index, key, value) => {
    setProductos((prev) => prev.map((p, i) => (i === index ? { ...p, [key]: value } : p)));
  };

  const agregarProducto = () => {
    setProductos((prev) => [...prev, { nombre: "", cantidad: 1 }]);
  };

  const quitarProducto = (index) => {
    if (productos.length > 1) {
      setProductos((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const limpiarTrabajo = () => {
    setPatente("");
    setProductos([{ nombre: "", cantidad: 1 }]);
    setResponsable(user || "");
    setArea(null);
    setSucursal(null);
  };

  // Flujos de interacción
  const handleInicio = () => {
    limpiarTrabajo();
    setModal("sucursal");
  };

  const handleSucursal = (suc) => {
    setSucursal(suc);
    if (suc === "CDT") {
      setModal("area");
    } else {
      setArea(null);
      setModal("acciones");
    }
  };

  const handleArea = (ar) => {
    setArea(ar);
    setModal("acciones");
  };

  const handleAccion = (accion) => {
    if (accion === "nuevo") setModal("form");
    else if (accion === "historial") setModal("historial");
  };

  const guardarTrabajo = () => {
    if (!patente || productos.some((p) => !p.nombre || p.cantidad <= 0) || !responsable) {
      alert("Completa todos los campos requeridos.");
      return;
    }
    const newTrabajo = {
      id: `TRB-${Date.now()}`,
      sucursal,
      area,
      patente,
      productos,
      responsable,
      fecha: new Date().toISOString().slice(0, 10),
      observaciones: "",
      finalizado: true,
    };
    addTrabajo(newTrabajo);
    productos.forEach((p) => aumentarStock && aumentarStock(p.nombre, -p.cantidad));
    limpiarTrabajo();
    setModal("sucursal");
  };

  const handleBackFrom = (from) => {
    switch (from) {
      case "area":
        setModal("sucursal");
        break;
      case "acciones":
        setModal(sucursal === "CDT" ? "area" : "sucursal");
        break;
      case "form":
        setModal("acciones");
        break;
      case "historial":
        setModal("acciones");
        break;
      case "sucursal":
        setModal("bienvenida");
        break;
      default:
        setModal("bienvenida");
        break;
    }
  };

  // Modal bienvenida
  return (
    <div className="app-bg" style={{ minHeight: "100vh" }}>
      {modal === "bienvenida" && (
        <div style={{
          position: "fixed",
          zIndex: 100,
          top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(60,80,160,0.09)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}>
          <div style={{
            background: "#fff",
            borderRadius: 22,
            padding: "42px 35px 36px 35px",
            boxShadow: "0 14px 60px #b6c2e079",
            minWidth: 280,
            maxWidth: 400,
            textAlign: "center",
            fontFamily: "system-ui, Arial, sans-serif",
            position: "relative"
          }}>
            <button
              onClick={() => window.history.back()}
              style={{
                position: "absolute",
                top: 18,
                right: 18,
                background: "#edf1fa",
                border: "none",
                borderRadius: "50%",
                width: 38,
                height: 38,
                fontSize: 24,
                color: "#666",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 1px 5px #dde7f931"
              }}
              title="Cerrar"
            >×</button>
            <div style={{
              fontWeight: 900,
              fontSize: 23,
              color: "#1a3e72",
              marginBottom: 7,
              letterSpacing: 0.6
            }}>
              Trabajos
            </div>
            <div style={{
              color: "#567",
              fontSize: 15,
              marginBottom: 18
            }}>
              Gestión simple de ejecución y registro de trabajos diarios
            </div>
            <button
              onClick={handleInicio}
              style={{
                fontWeight: 800,
                background: "linear-gradient(90deg, #4a91e2 18%, #5ae7eb 130%)",
                color: "#fff",
                border: "none",
                borderRadius: 16,
                fontSize: 20,
                boxShadow: "0 6px 30px #adcaf233",
                padding: "16px 44px",
                cursor: "pointer"
              }}
            >
              Iniciar flujo de trabajo
            </button>
          </div>
        </div>
      )}

      {modal === "sucursal" && (
        <AreaSelectPopup
          title="¿Dónde quieres realizar el trabajo?"
          options={SUCURSALES}
          onSelect={handleSucursal}
          onBack={() => handleBackFrom("sucursal")}
        />
      )}

      {modal === "area" && (
        <AreaSelectPopup
          title="¿En qué área de CDT?"
          options={AREAS.CDT}
          onSelect={handleArea}
          onBack={() => handleBackFrom("area")}
        />
      )}

      {modal === "acciones" && (
        <AreaSelectPopup
          title={`¿Qué deseas hacer en ${sucursal}${area ? ` - ${area}` : ""}?`}
          options={["nuevo", "historial"]}
          onSelect={handleAccion}
          onBack={() => handleBackFrom("acciones")}
        />
      )}

      {modal === "form" && (
        <TrabajoForm
          sucursal={sucursal}
          area={area}
          patente={patente}
          setPatente={setPatente}
          productos={productos}
          cambiarProducto={cambiarProducto}
          agregarProducto={agregarProducto}
          quitarProducto={quitarProducto}
          responsable={responsable}
          setResponsable={setResponsable}
          visible={true}
          onCancel={() => handleBackFrom("form")}
          onSubmit={guardarTrabajo}
        />
      )}

      {modal === "historial" && (
        <HistorialDeTrabajo
          trabajos={trabajos}
          visible={true}
          onBack={() => handleBackFrom("historial")}
        />
      )}
    </div>
  );
}

export default TrabajosPage;
