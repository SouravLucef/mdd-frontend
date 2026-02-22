import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    mobile: "",
    profession: "",
    password: "",
    confirm: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const res = await fetch("https://mdd-backend-5dg0.onrender.com/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess("Signup successful! Redirecting to login...");
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setError(data.error || "Signup failed.");
      }
    } catch (err) {
      setError("Server error. Please try again later.");
    }
  };

  return (
    <div className="content-box">
      <h3 className="mb-4 text-center">Create Account</h3>

      <form onSubmit={handleSignup}>
        <div className="mb-3">
          <label className="form-label">Username</label>
          <input name="username" type="text" required className="form-control" onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input name="email" type="email" className="form-control" onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label className="form-label">Mobile</label>
          <input name="mobile" type="text" className="form-control" onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label className="form-label">Profession</label>
          <input name="profession" type="text" className="form-control" onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input name="password" type="password" required className="form-control" onChange={handleChange} />
        </div>

        <div className="mb-4">
          <label className="form-label">Confirm Password</label>
          <input name="confirm" type="password" required className="form-control" onChange={handleChange} />
        </div>

        <div className="d-grid">
          <button type="submit" className="btn btn-success">Sign Up</button>
        </div>
      </form>

      {error && <div className="alert alert-danger mt-4">{error}</div>}
      {success && <div className="alert alert-success mt-4">{success}</div>}
    </div>
  );
}

export default Signup;
