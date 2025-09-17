import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();

  React.useEffect(() => {
    if (user) navigate("/dashboard");
  }, [user, navigate]);

  return (
    <div className="page-container" style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome to Electronics Store 🛒</h1>
      {!user && (
        <div style={{ marginTop: "24px", display: "flex", justifyContent: "center", gap: "16px" }}>
          <button className="btn" onClick={() => navigate("/login")}>Login</button>
          <button className="btn" onClick={() => navigate("/signup")}>Signup</button>
        </div>
      )}
    </div>
  );
}
