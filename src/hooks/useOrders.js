import { useState, useEffect } from "react";
import mockOrders from "../data/mockOrders";

function useOrders() {
  const [orders, setOrders] = useState([]);
  const [nroOrden, setNroOrden] = useState(
    Math.max(0, ...mockOrders.map(o => o.nroOrden || 0)) + 1
  );

  useEffect(() => {
    setOrders(mockOrders);
  }, []);

  // Agrega una nueva orden con nro correlativo y estado "pendiente" inicial en productos
  const addOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      nroOrden,
      productos: orderData.productos.map(p => ({
        ...p,
        estado: "pendiente"
      })),
    };
    setOrders(prev => [...prev, newOrder]);
    setNroOrden(prev => prev + 1);
  };

  // Actualiza la orden por id con datos nuevos
  const updateOrder = (id, updates) => {
    setOrders(prev =>
      prev.map(o => o.id === id ? { ...o, ...updates } : o)
    );
  };

  // Aprueba producto por índice dentro de la orden
  const aprobarProducto = (orderId, prodIdx) => {
    setOrders(prev =>
      prev.map(o =>
        o.id !== orderId
          ? o
          : {
              ...o,
              productos: o.productos.map((p, i) =>
                i === prodIdx ? { ...p, estado: "aprobado" } : p
              )
            }
      )
    );
  };

  // Rechaza producto por índice dentro de la orden
  const rechazarProducto = (orderId, prodIdx) => {
    setOrders(prev =>
      prev.map(o =>
        o.id !== orderId
          ? o
          : {
              ...o,
              productos: o.productos.map((p, i) =>
                i === prodIdx ? { ...p, estado: "rechazado" } : p
              )
            }
      )
    );
  };

  // Filtra por estado general de la orden
  const filterByStatus = (status) => {
    return orders.filter(o => o.estado === status);
  };

  // Cambia estado de orden principal (mantiene productos)
  const changeState = (id, newState, extraData = {}) => {
    const validStates = ["Solicitado", "Comprado", "Recepcionado", "Entregado"];
    if (!validStates.includes(newState)) return false;
    updateOrder(id, {
      estado: newState,
      ...extraData
    });
    return true;
  };

  // Obtener una orden completa por id
  const getOrderById = (id) => orders.find(o => o.id === id);

  return {
    orders,
    addOrder,
    updateOrder,
    filterByStatus,
    changeState,
    aprobarProducto,
    rechazarProducto,
    getOrderById
  };
}

export default useOrders;
