import React, { useState } from "react";
import "../styles/Login.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });
    setIsSubmitting(true);

    try {
      // Replace with your Express login endpoint
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Invalid email or password.");
      }

      // Save auth token if your backend returns one
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      setStatus({
        type: "success",
        message: data.message || "Login successful!",
      });

      setEmail("");
      setPassword("");
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not connect to the server.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <h1>Login</h1>

      {status.message && (
        <p className={`form-message ${status.type}`}>{status.message}</p>
      )}

      <form onSubmit={handleSubmit}>
        <label htmlFor="login-email">Email:</label>
        <input
          type="email"
          id="login-email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />

        <label htmlFor="login-password">Password:</label>
        <input
          type="password"
          id="login-password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
        />

        <input
          type="submit"
          value={isSubmitting ? "Logging in..." : "Login"}
          disabled={isSubmitting}
        />
      </form>
    </div>
  );
}

export default Login;
