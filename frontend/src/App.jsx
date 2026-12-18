import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../src/pages/Login";
import Home from "../src/pages/Home";
import Addemploye from "../src/pages/Addemploye";

function ProtectedRoute({ children }) {
  const isAuthenticated =
    localStorage.getItem("token") || localStorage.getItem("isLoggedIn");
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-employee"
        element={
          <ProtectedRoute>
            <Addemploye />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
