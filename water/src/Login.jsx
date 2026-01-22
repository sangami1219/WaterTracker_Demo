import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = localStorage.getItem("savedUsername");
    const savedPass = localStorage.getItem("savedPassword");

    if (username === savedUser && password === savedPass) {
      navigate("/home");
    } else {
      alert("Invalid Username or Password ❌");
    }
  };

  return (
    <div className="login-container">
      <h1 className="login-title">Laksmi Agency Website</h1>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* ⭐ Forgot Password Button ⭐ */}
        <button
          type="button"
          className="forgot-btn"
          onClick={() => navigate("/forgot-password")}
        >
          Forgot Password? 🔐
        </button>

        <button type="submit" className="login-btn">Enter ➡️</button>
      </form>

      <button
        className="signup-btn"
        onClick={() => navigate("/signup")}
      >
        New User? Sign Up ⭐
      </button>
    </div>
  );
};

export default Login;
