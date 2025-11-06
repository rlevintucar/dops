import { useState, useEffect } from "react";
import mockInventory from "../data/mockInventory";

// Este ejemplo usa solo mock, luego se puede adaptar para Firestore.
function useInventory(branchParam) {
  const [inventory, setInventory] = useState({});
  useEffect(() => {
    // Aquí luego puedes poner lógica de fetch Firestore si lo deseas
    setInventory(mockInventory[branchParam] || {});
  }, [branchParam]);
  return inventory;
}

export default useInventory;
