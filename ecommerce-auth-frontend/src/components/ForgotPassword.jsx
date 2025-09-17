import React, { useState } from "react";
import api from "../services/api.js";
import Input from "./common/Input.jsx";
import Button from "./common/Button.jsx";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    if (!email) {
      return setMessage({ type: "error", text: "Please enter your email." });
    }

    try {
      setLoading(true);
      await api.post("/forgot-password", { email });
      setMessage({
        type: "success",
        text: "Password reset link has been sent to your email.",
      });
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h2>Forgot Password</h2>
      <form onSubmit={handleForgotPassword} className="form">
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
          type="email"
          placeholder="Enter your registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Reset Link"}
        </Button>
      </form>
    </div>
  );
}
