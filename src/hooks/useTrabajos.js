import { useState, useEffect } from "react";
import mockTrabajos from "../data/mockTrabajos";
import useInventory from "./useInventory";

function useTrabajos(branchParam = "Apoquindo") {
  const [trabajos, setTrabajos] = useState([]);
  const { aumentarStock } = useInventory(branchParam);

  useEffect(() => {
    setTrabajos(mockTrabajos.filter(t => t.sucursal === branchParam));
  }, [branchParam]);

  // Agregar un trabajo nuevo
  const addTrabajo = (nuevoTrabajo) => {
    setTrabajos(prev => [...prev, nuevoTrabajo]);
    descontarProductos(nuevoTrabajo);
  };

  // Descontar productos de inventario al crear trabajo
  const descontarProductos = (trabajo) => {
    trabajo.productos.forEach(({ nombre, cantidad }) => {
      aumenarStockInventario(nombre, cantidad);
    });
  };

  // Función para interactuar con el hook de inventario
  const aumenarStockInventario = (nombre, cantidad) => {
    // Aquí llama al aumentarStock del hook real de inventario
    aumentarStock && aumentarStock(nombre, -cantidad); // sumas negativas restan
  };

  // Filtrar trabajos finalizados o en curso
  const filtrarPorFinalizado = (finalizado = true) => {
    return trabajos.filter(t => t.finalizado === finalizado);
  };

  // Marcar un trabajo como finalizado
  const finalizarTrabajo = (id) => {
    setTrabajos(prev => prev.map(t => t.id === id ? { ...t, finalizado: true } : t));
  };

  // Obtener trabajo por ID
  const getTrabajoById = (id) => trabajos.find(t => t.id === id);

  return {
    trabajos,
    addTrabajo,
    filtrarPorFinalizado,
    finalizarTrabajo,
    getTrabajoById,
  };
}

export default useTrabajos;
