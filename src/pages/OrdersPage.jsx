import React, { useState } from "react";
import useOrders from "../hooks/useOrders";
import useInventory from "../hooks/useInventory";
import NewOrderForm from "./NewOrderForm";
import { useNavigate } from "react-router-dom";

const SUCURSALES = ["Apoquindo", "CDT"];
const AREAS = {
  Apoquindo: ["Bodega", "Patio", "Asistencia"],
  CDT: ["Telemetria", "Taller", "Serviteca", "Patio"]
};

function OrdersPage() {
  const {
    orders,
    addOrder,
    filterByStatus,
    changeState,
    aprobarProducto,
    rechazarProducto,
  } = useOrders();
  const { aumentarStock } = useInventory("Apoquindo"); // Filtra branch según orden real al sumar

  const [showNewOrderForm, setShowNewOrderForm] = useState(false);
  const [tab, setTab] = useState("procesos");
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [histExpanded, setHistExpanded] = useState(null);
  const [recepcionModal, setRecepcionModal] = useState(null);
  const [entregaModal, setEntregaModal] = useState(null);
  const [responsableRecepcion, setResponsableRecepcion] = useState("");
  const [sucursalEntrega, setSucursalEntrega] = useState("Apoquindo");
  const [areaEntrega, setAreaEntrega] = useState("");
  const navigate = useNavigate();

  const solicitado = filterByStatus("Solicitado");
  const comprado = filterByStatus("Comprado");
  const recepcionado = filterByStatus("Recepcionado");
  const entregado = orders.filter((o) => o.estado === "Entregado");

  // Suma productos aprobados al inventario
  const sumarAlInventario = (orden) => {
    orden.productos
      .filter(p => p.estado === "aprobado")
      .forEach(p => aumentarStock(p.nombre, p.cantidad));
  };

  const handleAvanzarEstado = (order) => {
    if (order.estado === "Solicitado") {
      changeState(order.id, "Comprado");
    } else if (order.estado === "Comprado") {
      setRecepcionModal(order);
    } else if (order.estado === "Recepcionado") {
      setEntregaModal(order);
      setSucursalEntrega(order.sucursalDestino);
      setAreaEntrega(order.areaDestino || "");
    }
  };

  const handleConfirmRecepcion = () => {
    if (!responsableRecepcion) {
      alert("Ingresa el responsable de recepción");
      return;
    }
    changeState(recepcionModal.id, "Recepcionado", {
      responsableRecepcion,
      fechaRecepcion: new Date().toISOString().slice(0, 10),
    });
    setRecepcionModal(null);
    setResponsableRecepcion("");
  };

  const handleConfirmEntrega = () => {
    if (!sucursalEntrega || !areaEntrega) {
      alert("Selecciona sucursal y área de entrega");
      return;
    }
    changeState(entregaModal.id, "Entregado", {
      fechaEntrega: new Date().toISOString().slice(0, 10),
      sucursalDestino: sucursalEntrega,
      areaDestino: areaEntrega,
      fechaFinalizacion: new Date().toISOString().slice(0, 10),
    });
    sumarAlInventario(entregaModal);
    setEntregaModal(null);
    setSucursalEntrega("Apoquindo");
    setAreaEntrega("");
  };

  const handleCrearOrden = (newOrder) => {
    addOrder(newOrder);
    setShowNewOrderForm(false);
    setTab("procesos");
  };

  return (
    <div className="app-bg" style={{ padding: 20, minHeight: "96vh", position: "relative" }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 20
      }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            borderRadius: 20,
            background: "#f0f3fa",
            color: "#2271d4",
            border: "none",
            fontWeight: 700,
            fontSize: 16,
            padding: "8px 24px",
            cursor: "pointer"
          }}
        >
          ← Volver
        </button>
        <h1 style={{
          margin: "0 auto",
          fontWeight: 900,
          letterSpacing: 0.4,
          fontSize: 28,
          textAlign: "center",
          color: "#1a3e72"
        }}>
          Compras
        </h1>
        <span style={{ width: 120 }}></span>
      </div>

      <div style={{ display: "flex", justifyContent: "center", marginBottom: 30 }}>
        <button
          onClick={() => setTab("procesos")}
          className={tab === "procesos" ? "orders-tab-active" : "orders-tab"}
          style={{ fontWeight: "bold", padding: "9px 32px", borderRadius: 20 }}
        >
          En proceso
        </button>
        <button
          onClick={() => setTab("historial")}
          className={tab === "historial" ? "orders-tab-active" : "orders-tab"}
          style={{ fontWeight: "bold", padding: "9px 32px", borderRadius: 20, marginLeft: 14 }}
        >
          Historial
        </button>
      </div>

      {/* FORMULARIO MODAL SOLO/FLOTANTE */}
      {tab === "procesos" && showNewOrderForm && (
        <div style={{
          position: "fixed",
          zIndex: 100,
          top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(220, 229, 245, 0.85)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <div style={{
            maxWidth: 470,
            width: "92vw",
            margin: "auto",
            background: "#fff",
            borderRadius: 20,
            boxShadow: "0 8px 30px #c2d2eb",
            padding: "32px 40px",
            position: "relative"
          }}>
            <button onClick={() => setShowNewOrderForm(false)}
              style={{
                position: "absolute",
                left: 24,
                top: 18,
                background: "#f2f6fc",
                color: "#8a9bb9",
                padding: "8px 22px",
                fontWeight: "700",
                borderRadius: 10,
                border: "none",
                cursor: "pointer"
              }}
            >
              ← Volver
            </button>
            <NewOrderForm
              onCancel={() => setShowNewOrderForm(false)}
              onCreate={handleCrearOrden}
            />
          </div>
        </div>
      )}

      {/* SOLO MUESTRA "resto" si NO está el form */}
      {!(tab === "procesos" && showNewOrderForm) && (
        <>
          {/* Proceso: columnas de órdenes */}
          {tab === "procesos" && (
            <>
              <div style={{ textAlign: "right", marginBottom: 20 }}>
                <button
                  onClick={() => setShowNewOrderForm(true)}
                  style={{
                    background: "#4abb59",
                    color: "white",
                    border: "none",
                    borderRadius: 12,
                    padding: "12px 32px",
                    fontWeight: "bold",
                    fontSize: 16,
                    boxShadow: "0 5px 15px #a5d6a2"
                  }}
                >
                  + Generar solicitud de compra
                </button>
              </div>
              <div style={{ display: "flex", gap: 28, marginTop: 20, alignItems: "flex-start" }}>
                {[
                  { title: "Solicitado", data: solicitado, estado: "Solicitado" },
                  { title: "Comprado", data: comprado, estado: "Comprado" },
                  { title: "Recepcionado", data: recepcionado, estado: "Recepcionado" }
                ].map(({ title, data, estado }) => (
                  <div key={title} style={{
                    flex: 1,
                    background: "#fff",
                    borderRadius: 24,
                    padding: 22,
                    boxShadow: "0 6px 30px #e4e9f9",
                    minHeight: 350,
                    marginBottom: 36
                  }}>
                    <h3 style={{ textAlign: "center", fontWeight: 800, color: "#2876cd", letterSpacing: 0.5, fontSize: 21 }}>{title}</h3>
                    {data.length === 0 ? (
                      <p style={{ color: "#aab", textAlign: "center" }}>Sin órdenes</p>
                    ) : (
                      data.map((ord) => (
                        <div key={ord.id} style={{
                          border: "1.5px solid #dde3fa",
                          borderRadius: 18,
                          padding: 16,
                          marginBottom: 18,
                          background: "#f4faff",
                          boxShadow: "0 4px 12px #deecfa",
                          transition: "box-shadow 0.3s",
                          position: "relative",
                          cursor: "pointer"
                        }} onClick={() => setExpandedOrder(ord)}>
                          <div style={{ position: "absolute", top: 10, left: 16, color: "#2e6dc4", fontWeight: 800, fontSize: 15, letterSpacing: 0.5 }}>
                            OC #{ord.nroOrden}
                          </div>
                          <div style={{ fontWeight: 700, color: "#21365c", fontSize: 17, marginTop: 25 }}>
                            {ord.sucursalDestino} - {ord.areaDestino}
                          </div>
                          <span style={{ color: "#5f718c", fontWeight: 500, marginBottom: 5 }}>
                            {ord.productos.length} productos
                          </span>
                          {estado === "Recepcionado" && ord.responsableRecepcion && (
                            <span style={{ color: "#aa3", fontSize: 13 }}>
                              Responsable: {ord.responsableRecepcion}
                            </span>
                          )}
                          <button
                            onClick={e => { e.stopPropagation(); handleAvanzarEstado(ord); }}
                            style={{
                              marginTop: 8,
                              background: "#2876cd",
                              border: "none",
                              borderRadius: 12,
                              color: "white",
                              fontWeight: "700",
                              padding: "9px 0",
                              width: "100%",
                              fontSize: 16,
                              letterSpacing: 0.2,
                              cursor: "pointer"
                            }}
                          >
                            {estado === "Solicitado" ? "Marcar como Comprado"
                              : estado === "Comprado" ? "Marcar como Recepcionado"
                                : "Marcar como Entregado"}
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Modal detalle OC */}
          {expandedOrder && (
            <div className="modal-overlay" onClick={() => setExpandedOrder(null)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ minWidth: 420 }}>
                <h2 style={{ textAlign: "center", marginBottom: 16 }}>
                  OC #{expandedOrder.nroOrden} <span style={{ fontSize: 16, color: "#558" }}>
                    ({expandedOrder.sucursalDestino} - {expandedOrder.areaDestino})
                  </span>
                </h2>
                <table style={{ width: "100%", marginBottom: 18 }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: "left" }}>Producto</th>
                      <th>Cantidad</th>
                      <th>Estado</th>
                      <th>Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {expandedOrder.productos.map((prod, idx) => (
                      <tr key={idx} style={{ background: idx % 2 ? "#f4faff" : "#fff" }}>
                        <td>{prod.nombre}</td>
                        <td style={{ textAlign: "center" }}>{prod.cantidad}</td>
                        <td style={{
                          color: prod.estado === "aprobado" ? "#4cb368"
                            : prod.estado === "rechazado" ? "#d15b35" : "#cdb200",
                          fontWeight: 600
                        }}>{prod.estado.charAt(0).toUpperCase() + prod.estado.slice(1)}
                        </td>
                        <td>
                          {tab === "procesos" && expandedOrder.estado === "Solicitado" && prod.estado === "pendiente" && (
                            <>
                              <button
                                onClick={e => { e.stopPropagation(); aprobarProducto(expandedOrder.id, idx); }}
                                style={{ background: "#4cb368", color: "#fff", borderRadius: 6, border: "none", padding: "5px 12px", fontWeight: 700, cursor: "pointer", marginRight: 6 }}>Aprobar</button>
                              <button
                                onClick={e => { e.stopPropagation(); rechazarProducto(expandedOrder.id, idx); }}
                                style={{ background: "#e46b6b", color: "#fff", borderRadius: 6, border: "none", padding: "5px 12px", fontWeight: 700, cursor: "pointer" }}>Rechazar</button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button onClick={() => setExpandedOrder(null)} style={{
                  marginTop: 8,
                  background: "#eeeeee",
                  color: "#444",
                  border: "none",
                  borderRadius: 8,
                  padding: "9px 24px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}>
                  Cerrar
                </button>
              </div>
            </div>
          )}

          {/* HISTORIAL agrupado por OC, expande al click */}
          {tab === "historial" && (
            <div style={{
              background: "#fff",
              borderRadius: 24,
              boxShadow: "0 6px 24px #e2e7f8",
              padding: 36,
              maxWidth: 1150,
              margin: "35px auto"
            }}>
              <h3 style={{
                textAlign: "center",
                fontSize: 24,
                fontWeight: 800,
                color: "#335680",
                letterSpacing: 0.6,
                marginBottom: 30
              }}>Historial de compras realizadas</h3>
              {entregado.length === 0 ? (
                <div style={{ textAlign: "center", color: "#bbc" }}>
                  No hay compras finalizadas aún.
                </div>
              ) : (
                <div>
                  {entregado.map(ord => (
                    <div key={ord.id} style={{
                      background: "#f4faff",
                      marginBottom: 24,
                      borderRadius: 16,
                      boxShadow: "0 1px 6px #e4e9f9",
                      padding: "16px 24px",
                      cursor: "pointer"
                    }}>
                      <div onClick={() => setHistExpanded(histExpanded === ord.id ? null : ord.id)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <b style={{ fontSize: 18, color: "#219" }}>Orden #{ord.nroOrden}</b>
                        <span>{ord.fechaFinalizacion || ord.fechaEntrega || ord.fechaCreacion}</span>
                      </div>
                      {histExpanded === ord.id && (
                        <div style={{ marginTop: 18 }}>
                          <table style={{ width: "100%" }}>
                            <thead>
                              <tr>
                                <th style={{ textAlign: "left" }}>Producto</th>
                                <th>Cantidad</th>
                                <th>Estado</th>
                              </tr>
                            </thead>
                            <tbody>
                              {ord.productos.map((prod, i) => (
                                <tr key={i}>
                                  <td>{prod.nombre}</td>
                                  <td style={{ textAlign: "center" }}>{prod.cantidad}</td>
                                  <td style={{ textAlign: "center", color: prod.estado === "aprobado" ? "#4cb368" : "#d15b35", fontWeight: 600 }}>
                                    {prod.estado}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Modals recepción y entrega */}
          {recepcionModal && (
            <div className="modal-overlay">
              <div className="modal-content">
                <h4>Asignar responsable de recepción</h4>
                <input
                  type="text"
                  value={responsableRecepcion}
                  onChange={(e) => setResponsableRecepcion(e.target.value)}
                  placeholder="Nombre responsable"
                  style={{ width: "100%", padding: 10, marginBottom: 16, fontSize: 14, borderRadius: 6, border: "1px solid #ccc" }}
                />
                <button onClick={handleConfirmRecepcion} style={{ marginRight: 12, padding: "10px 18px" }}>
                  Confirmar
                </button>
                <button onClick={() => setRecepcionModal(null)} style={{ padding: "10px 18px" }}>
                  Cancelar
                </button>
              </div>
            </div>
          )}
          {entregaModal && (
            <div className="modal-overlay">
              <div className="modal-content">
                <h4>Asignar sucursal y área para entrega</h4>
                <label>
                  Sucursal:
                  <select
                    value={sucursalEntrega}
                    onChange={(e) => setSucursalEntrega(e.target.value)}
                    style={{ width: "100%", padding: 10, marginBottom: 12, borderRadius: 6, border: "1px solid #ccc" }}
                  >
                    {SUCURSALES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Área:
                  <select
                    value={areaEntrega}
                    onChange={(e) => setAreaEntrega(e.target.value)}
                    style={{ width: "100%", padding: 10, marginBottom: 12, borderRadius: 6, border: "1px solid #ccc" }}
                  >
                    {(AREAS[sucursalEntrega] || []).map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </label>
                <button onClick={handleConfirmEntrega} style={{ marginRight: 12, padding: "10px 18px" }}>
                  Confirmar entrega
                </button>
                <button onClick={() => setEntregaModal(null)} style={{ padding: "10px 18px" }}>
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default OrdersPage;
