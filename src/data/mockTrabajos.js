// src/data/mockTrabajos.js
const mockTrabajos = [
  {
    id: "TRB-001",
    sucursal: "Apoquindo",
    area: "Bodega",
    patente: "TTZK65",
    productos: [
      { nombre: "Ampolleta", cantidad: 2 },
      { nombre: "Batería AA", cantidad: 1 }
    ],
    responsable: "Juan Operario",
    fecha: "2025-11-05",
    observaciones: "Cambio de ampolletas",
    finalizado: true
  },
  {
    id: "TRB-002",
    sucursal: "CDT",
    area: "Patio",
    patente: "CJHR28",
    productos: [
      { nombre: "Aceite Motor", cantidad: 1 }
    ],
    responsable: "Ana Logueada",
    fecha: "2025-11-02",
    observaciones: "Mantenimiento preventivo patio",
    finalizado: true
  },
  {
    id: "TRB-003",
    sucursal: "CDT",
    area: "Telemetria",
    patente: "KJHL22",
    productos: [
      { nombre: "Sensores", cantidad: 3 }
    ],
    responsable: "Carlos CDT Telemetria",
    fecha: "2025-11-03",
    observaciones: "",
    finalizado: false // Trabajo en progreso
  }
];

export default mockTrabajos;
