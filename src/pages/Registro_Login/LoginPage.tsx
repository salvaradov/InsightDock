import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate(); // Para redirigir después del login

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  console.log("Submit disparado", { username, password });

  try {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include", 
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (data.success) {
      console.log("Usuario logueado:", data.user);
      alert("Login exitoso");
      window.location.href = "/"; // redirige al home
    } else {
      alert(data.message);
    }
  } catch (err) {
    console.error("Error al llamar login:", err);
    alert("Error al conectarse al servidor");
  }
};

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Iniciar Sesión</h2>

        {error && <p className="login-error">{error}</p>}

        <label htmlFor="username">Usuario</label>
        <input
          type="text"
          id="username"
          value={username}
          placeholder="Usuario"
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label htmlFor="password">Contraseña</label>
        <input
          type="password"
          id="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Entrar</button>

        <div className="login-footer">
          <span>------------ o ------------</span>
          <p>
            ¿No tienes una cuenta? <Link to="/register">Registrate</Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;