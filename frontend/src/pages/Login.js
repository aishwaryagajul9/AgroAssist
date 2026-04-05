import React, { useState } from "react";
import { loginUser } from "../services/authService";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await loginUser({ email, password });

    if (data.message) {
      alert("Login successful! Welcome " + data.user.name);

      // ✅ Save user
      localStorage.setItem("user", JSON.stringify(data.user));

      // ✅ IMPORTANT CHANGE (Home pe redirect)
      window.location.href = "/home";
      localStorage.setItem("user", JSON.stringify(data.user));

    } else {
      alert(data.error || "Login failed");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Login to AgroAssist</h2>
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type="submit" className="login-btn">Login</button>
        </form>
        <div>Don't have an account? <a href="/register">Register</a></div>
      </div>
    </div>
  );
}

export default Login;