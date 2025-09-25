// src/pages/Register.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../api";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    const res = await register({ username, email, password });
    if (res.id) {
      setSuccess(true);
      setTimeout(() => navigate("/login"), 1500);
    } else {
      setError(res.detail || "Registration failed");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 400 }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Username</label>
          <input type="text" className="form-control" value={username} onChange={e => setUsername(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input type="email" className="form-control" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">Registration successful! Redirecting...</div>}
        <button type="submit" className="btn btn-primary w-100">Register</button>
        <button type="button" className="btn btn-link w-100" onClick={() => navigate("/login")}>Back to Login</button>
      </form>
    </div>
  );
}

export default Register;
