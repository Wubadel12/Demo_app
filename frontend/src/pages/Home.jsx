import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div className="home-page">
      <header className="home-header">
        <div className="home-header-inner">
          <Link to="/home" className="home-brand">
            Dashboard
          </Link>

          <nav className="home-nav">
            <Link to="/home" className="nav-link active">
              Home
            </Link>
            <Link to="/add-employee" className="nav-link">
              Add Employee
            </Link>
            <button
              type="button"
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </nav>
        </div>
      </header>

      <main className="home-main">
        <section className="welcome-card">
          <div>
            <h1>Welcome back!</h1>
            <p>
              You are logged in. Manage employees, track operations, or jump
              straight into adding a new team member.
            </p>
          </div>
          <Link to="/add-employee" className="primary-btn">
            + Add Employee
          </Link>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Total Employees</span>
            <strong className="stat-value">12</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Active Tasks</span>
            <strong className="stat-value">8</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Completed Today</span>
            <strong className="stat-value">5</strong>
          </div>
        </section>

        <section className="actions-section">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <Link to="/add-employee" className="action-card">
              <h3>Add New Employee</h3>
              <p>Create a new employee account with email and password.</p>
            </Link>

            <div className="action-card">
              <h3>View Employees</h3>
              <p>Browse and manage your existing employee list.</p>
            </div>

            <div className="action-card">
              <h3>Account Settings</h3>
              <p>Update your profile details and security preferences.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;