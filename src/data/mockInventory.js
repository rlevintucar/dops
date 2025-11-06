// src/data/mockInventory.js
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
    Asistencia: []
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

export default mockInventory;
