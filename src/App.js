import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Páginas principales
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import ApoquindoPage from "./pages/ApoquindoPage";
import CDTPage from "./pages/CDTPage";
import DatabasePage from "./pages/DatabasePage";
import InventoryView from "./pages/InventoryView";
import AddInventoryForm from "./pages/AddInventoryForm";
import OrdersPage from "./pages/OrdersPage";
import TrabajosPage from "./pages/TrabajosPage";  // <----- Importar TrabajosPage

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (username) => {
    setUser(username);
  };

  const handleLogout = () => {
    setUser(null);
  };

  // Si no ha iniciado sesión, redirige a login
  if (!user) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<LoginPage onLogin={handleLogin} />} />
        </Routes>
      </BrowserRouter>
    );
  }

  // Usuario logueado: rutas protegidas
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate replace to="/home" />} />
        <Route
          path="/home"
          element={<HomePage user={user} onLogout={handleLogout} />}
        />

        {/* Inventario */}
        <Route path="/inventario/ver/:branch" element={<InventoryView />} />
        <Route path="/inventario/añadir" element={<AddInventoryForm />} />

        {/* Compras */}
        <Route path="/compras" element={<OrdersPage />} />

        {/* Trabajos */}
        <Route path="/trabajos" element={<TrabajosPage user={user} />} />  {/* <-- Añadido */}

        {/* Autos/Apoquindo/CDT */}
        <Route
          path="/apoquindo"
          element={<ApoquindoPage user={user} onBack={() => window.history.back()} />}
        />
        <Route
          path="/cdt"
          element={<CDTPage user={user} onBack={() => window.history.back()} />}
        />

        {/* Base de datos */}
        <Route
          path="/base-de-datos"
          element={<DatabasePage user={user} onBack={() => window.history.back()} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
