import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";
import Loader from "../components/Loader.jsx";
import { getAllDonors } from "../services/donorService.js";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [totalDonors, setTotalDonors] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getAllDonors({ limit: 1 });
        setTotalDonors(data.total ?? 0);
      } catch (err) {
        setError(
          err.response?.data?.message || "Could not load donor statistics."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="page">
      <section className="dashboard-header">
        <div>
          <p className="auth-card__eyebrow">Dashboard</p>
          <h1 className="section__title">Welcome back, {user?.name || "friend"}</h1>
          <p className="hero__subtitle">
            Manage your donor profile and keep track of the community you're part of.
          </p>
        </div>
        <button type="button" className="btn btn--outline" onClick={handleLogout}>
          Log out
        </button>
      </section>

      <section className="stat-row">
        <div className="stat-card">
          <span className="stat-card__label">Registered donors</span>
          {loading ? (
            <Loader label="Counting" />
          ) : error ? (
            <span className="form-error">{error}</span>
          ) : (
            <span className="stat-card__value">{totalDonors}</span>
          )}
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Quick actions</h2>
        <div className="nav-card-grid">
          <Link to="/add-donor" className="nav-card">
            <h3 className="nav-card__title">Add a donor profile</h3>
            <p className="nav-card__text">Register yourself or someone else as an available donor.</p>
          </Link>

          <Link to="/donors" className="nav-card">
            <h3 className="nav-card__title">Browse donors</h3>
            <p className="nav-card__text">Search the full donor directory by blood group and city.</p>
          </Link>

          <Link to="/about" className="nav-card">
            <h3 className="nav-card__title">About LifeLine</h3>
            <p className="nav-card__text">Learn how this portal connects donors and recipients.</p>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
