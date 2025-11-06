import React, { useState } from "react";

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim() !== "" && password.trim() !== "") {
      onLogin(username);
    } else {
      alert("Por favor ingresa usuario y contraseña");
    }
  };

  return (
    <div className="login-bg">
      <form className="login-card" onSubmit={handleSubmit} noValidate>
        {/* Logo cuadrado tipo DOPS */}
        <div className="login-logo">DOPS</div>
        <div className="login-title">Bienvenido</div>
        <div className="login-subtitle">Inicia sesión en tu cuenta</div>

        <label className="login-label" htmlFor="username">
          Usuario
        </label>
        <input
          className="login-input"
          id="username"
          type="text"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Tu usuario"
          autoFocus
        />

        <label className="login-label" htmlFor="password">
          Contraseña
        </label>
        <input
          className="login-input"
          id="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Tu contraseña"
        />

        <button type="submit" className="login-button">
          Iniciar Sesión
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
