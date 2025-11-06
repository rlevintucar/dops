// src/data/mockOrders.js
const mockOrders = [
  {
    id: "OC1",
    nroOrden: 1,
    productos: [
      { nombre: "Baterías AA", cantidad: 20, estado: "pendiente" },
      { nombre: "Lámparas LED", cantidad: 8, estado: "aprobado" }
    ],
    sucursalDestino: "Apoquindo",
    areaDestino: "Bodega",
    correoDestino: "compras@dops.cl",
    estado: "Solicitado",  // Puede ser "Solicitado", "Comprado", "Recepcionado", "Entregado"
    fechaCreacion: "2025-11-01",
    responsableRecepcion: "",
    fechaRecepcion: "",
    fechaEntrega: "",
    fechaFinalizacion: "",
    historial: []
  },
  {
    id: "OC2",
    nroOrden: 2,
    productos: [
      { nombre: "Taladro inalámbrico", cantidad: 5, estado: "pendiente" },
      { nombre: "Juego de brocas", cantidad: 2, estado: "rechazado" }
    ],
    sucursalDestino: "CDT",
    areaDestino: "Taller",
    correoDestino: "compras@dops.cl",
    estado: "Comprado",
    fechaCreacion: "2025-11-03",
    responsableRecepcion: "",
    fechaRecepcion: "",
    fechaEntrega: "",
    fechaFinalizacion: "",
    historial: []
  },
  {
    id: "OC3",
    nroOrden: 3,
    productos: [
      { nombre: "Cinta aislante", cantidad: 30, estado: "aprobado" }
    ],
    sucursalDestino: "Apoquindo",
    areaDestino: "Patio",
    correoDestino: "compras@dops.cl",
    estado: "Recepcionado",
    fechaCreacion: "2025-10-23",
    responsableRecepcion: "Juan Pérez",
    fechaRecepcion: "2025-10-25",
    fechaEntrega: "",
    fechaFinalizacion: "",
    historial: []
  },
  {
    id: "OC4",
    nroOrden: 4,
    productos: [
      { nombre: "Aceite motor", cantidad: 12, estado: "aprobado" },
      { nombre: "Filtro aire", cantidad: 5, estado: "aprobado" }
    ],
    sucursalDestino: "CDT",
    areaDestino: "Serviteca",
    correoDestino: "compras@dops.cl",
    estado: "Entregado",
    fechaCreacion: "2025-10-01",
    responsableRecepcion: "Ana Gómez",
    fechaRecepcion: "2025-10-03",
    fechaEntrega: "2025-10-05",
    fechaFinalizacion: "2025-10-07",
    historial: []
  }
];

export default mockOrders;
