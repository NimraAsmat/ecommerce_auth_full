import React, { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../services/api.js";
import Input from "./common/Input.jsx";
import Button from "./common/Button.jsx";

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    if (password !== confirmPassword) {
      return setMessage({ type: "error", text: "Passwords do not match" });
    }

    try {
      setLoading(true);
      const res = await api.post(`/reset-password/${token}`, { password });
      setMessage({ type: "success", text: res.data.message || "Password reset successful!" });

      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Reset failed. Try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h2>Reset Password</h2>
      <form onSubmit={handleReset} className="form">
        {message.text && (
          <div
            className={
              message.type === "error" ? "error-message" : "success-message"
            }
          >
            {message.text}
          </div>
        )}

        <Input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Input
          type="password"
          placeholder="Confirm New Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <Button type="submit" disabled={loading}>
          {loading ? "Resetting..." : "Reset Password"}
        </Button>

        <p style={{ marginTop: "12px" }}>
          <Link to="/login" style={{ color: "#2563eb" }}>
            Back to Login
          </Link>
        </p>
      </form>
    </div>
  );
}
