import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  // const [username, setUsername] = useState(null);
  const [username, setUsername] = useState(() => sessionStorage.getItem("username"));

  const navigate = useNavigate();
  

  useEffect(() => {
    const storedUsername = sessionStorage.getItem("username");
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, []);

  const handleLogout = () => {
    sessionStorage.clear();
    setUsername(null);
    navigate("/");
  };

  return (
    <div className="content-box text-center">
      <h1>EEG MDD Classifier</h1>
      <p className="mt-3">
        This application helps detect Major Depressive Disorder using EEG data and machine learning models.
      </p>

      {username ? (
        <>
          <h4 className="mt-4">Welcome, {username}!</h4>
          <div className="mt-3">
            <Link to="/predict" className="btn btn-primary me-3">
              Upload EEG & Predict
            </Link>
            <Link to="/history" className="btn btn-outline-secondary me-3">
              View History
            </Link>
            
          </div>
        </>
      ) : (
        <div className="mt-4">
          <Link to="/login" className="btn btn-outline-primary me-3">
            Login
          </Link>
          <Link to="/signup" className="btn btn-primary">
            Sign Up
          </Link>
        </div>
      )}

      <div className="mt-5">
        <img
          src="/AEEG.jpg"
          alt="EEG"
          style={{ maxWidth: "80%",maxHeight:"80%", borderRadius: "12px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}
        />
      </div>
    </div>
  );
}

export default Home;
