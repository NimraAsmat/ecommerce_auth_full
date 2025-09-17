import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api.js";
import Input from "./common/Input.jsx";
import Button from "./common/Button.jsx";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [consent, setConsent] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    if (!username || !email || !password || !confirmPassword) {
      setMessage({ type: "error", text: "Please fill in all fields." });
      return;
    }
    if (password !== confirmPassword) {
      return setMessage({ type: "error", text: "Passwords do not match!" });
    }
    if (!consent) {
      return setMessage({
        type: "error",
        text: "You must agree to the Terms & Conditions.",
      });
    }

    try {
      await api.post("/signup", { username, email, password });
      setMessage({ type: "success", text: "Signup successful! Please login." });
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Signup failed",
      });
    }
  };

  return (
    <div className="page-container">
      <h2>Signup</h2>
      <form onSubmit={handleSignup} className="form">
        {message.text && (
          <div className={message.type === "error" ? "error-message" : "success-message"}>
            {message.text}
          </div>
        )}
        <Input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        <label className="checkbox-container">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          I agree to the Terms & Conditions
        </label>
        <Button type="submit">Signup</Button>
      </form>
    </div>
  );
}
