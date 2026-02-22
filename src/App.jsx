import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Contact from "./Contact";
import Login from "./Login";
import Signup from "./Signup";
import AdminDashboard from "./AdminDashboard";
import UploadPredict from "./UploadPredict";
import History from "./History";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem("loggedIn") === "true");
  const [username, setUsername] = useState(localStorage.getItem("username") || "");

  useEffect(() => {
    setIsLoggedIn(localStorage.getItem("loggedIn") === "true");
    setUsername(localStorage.getItem("username") || "");
  }, []);

  const handleLogout = () => {
    fetch("https://mdd-backend-5dg0.onrender.com/api/auth/logout", {
      method: "POST",
      credentials: "include"
    }).then(() => {
      localStorage.clear();
      setIsLoggedIn(false);
      // setUsername("");
      sessionStorage.clear();
      setUsername(null);
      window.location.href = "/";
    });
  };

  return (
    <Router>
      <nav className="navbar navbar-dark bg-dark px-4">
        <span className="navbar-brand">
          <strong>EEG MDD Predictor</strong>
        </span>
        <div>
          <Link to="/" className="nav-link d-inline text-white">Home</Link>
          <Link to="/contact" className="nav-link d-inline text-white ms-3">Contact</Link>

          {!isLoggedIn ? (
            <>
              <Link to="/login" className="nav-link d-inline text-white ms-3">Login</Link>
              <Link to="/signup" className="nav-link d-inline text-white ms-3">Sign Up</Link>
              <Link to="/admin" className="nav-link d-inline text-white ms-3">Admin</Link>
            </>
          ) : (
            <>
              <Link to="/predict" className="nav-link d-inline text-white ms-3">Predict</Link>
              <Link to="/history" className="nav-link d-inline text-white ms-3">History</Link>
              <span className="nav-link d-inline text-white ms-3" onClick={handleLogout} style={{ cursor: "pointer" }}>
                Logout ({username})
              </span>
            </>
          )}

          
        </div>
      </nav>

      <div className="main-container p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/predict" element={<UploadPredict />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
