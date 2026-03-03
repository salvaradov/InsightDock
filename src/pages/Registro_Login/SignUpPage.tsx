import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const SignUpPage: React.FC = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log("Submit signup disparado", { username, email, password, confirmPassword });

    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, email, password, confirmPassword }),
      });

      const data = await response.json();

      if (data.success) {
        console.log("Usuario registrado:", data.user);
        alert("Cuenta creada exitosamente ✅");
        // después del registro, lo más común es redirigir al login
        navigate("/login");
        // si quisieras loguearlo automáticamente:
        // window.location.href = "/";
      } else {
        setError(data.message);
      }
    } catch (err) {
      console.error("Error en signup:", err);
      setError("Error al conectarse al servidor");
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Crear Cuenta</h2>

        {error && <p className="login-error">{error}</p>}

        <label htmlFor="username">Nombre de usuario</label>
        <input
          type="text"
          id="username"
          value={username}
          placeholder="Usuario"
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          placeholder="correo@ejemplo.com"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Contraseña</label>
        <input
          type="password"
          id="password"
          value={password}
          placeholder="Contraseña"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label htmlFor="confirmPassword">Confirmar Contraseña</label>
        <input
          type="password"
          id="confirmPassword"
          value={confirmPassword}
          placeholder="Confirmar Contraseña"
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <button type="submit">Registrarse</button>

        <div className="login-footer">
          <span>------------ o ------------</span>
          <p>
            ¿Ya tienes una cuenta? <Link to="/login">Inicia Sesión</Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default SignUpPage;