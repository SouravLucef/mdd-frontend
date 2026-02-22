import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("https://mdd-backend-5dg0.onrender.com/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // localStorage.setItem("loggedIn", "true");
        // localStorage.setItem("username", username);
        sessionStorage.setItem("username", username);
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("username", data.username || username); // backend must return this
        setIsLoggedIn(true);

        // setIsLoggedIn(true);
        navigate("/");
        window.location.reload(); 
      } else {
        setError(data.error || "Login failed. Try again.");
      }
    } catch (err) {
      setError("Server error. Please check connection.");
    }
  };

  return (
    <div className="content-box">
      <h3 className="mb-4 text-center">Login</h3>

      <form onSubmit={handleLogin}>
        <div className="mb-3">
          <label htmlFor="username" className="form-label">Username</label>
          <input
            type="text"
            required
            className="form-control"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            type="password"
            required
            className="form-control"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="d-grid">
          <button type="submit" className="btn btn-primary">Login</button>
        </div>
      </form>

      {error && (
        <div className="alert alert-danger mt-4" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}

export default Login;
