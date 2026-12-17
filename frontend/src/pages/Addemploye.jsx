import React, { useState } from "react";
import "../styles/Addemploye.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

function Addemploye() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });
    setIsSubmitting(true);

    const employeeData = {
      first_name: firstName,
      last_name: lastName,
      email,
      password,
    };

    try {
      // Replace the URL and port with your Express backend endpoint
      const response = await fetch(`${API_URL}/add-employee`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(employeeData),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Failed to add employee.");
      }

      setStatus({
        type: "success",
        message: data.message || "Employee added successfully!",
      });

      // Clear the form after a successful save
      setFirstName("");
      setLastName("");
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
    <div className="add-employee">
      <h1>Add employee</h1>

      {status.message && (
        <p className={`form-message ${status.type}`}>{status.message}</p>
      )}

      <form onSubmit={handleSubmit}>
        <label htmlFor="fname">First name:</label>
        <input
          type="text"
          id="fname"
          name="fname"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />

        <label htmlFor="lname">Last name:</label>
        <input
          type="text"
          id="lname"
          name="lname"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />

        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <input
          type="submit"
          value={isSubmitting ? "Submitting..." : "Submit"}
          disabled={isSubmitting}
        />
      </form>
    </div>
  );
}

export default Addemploye;
