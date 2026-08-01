import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <span className="navbar__brand-mark" aria-hidden="true"></span>
          LifeLine
        </Link>

        <button
          type="button"
          className="navbar__toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu} className="navbar__link">
            Home
          </NavLink>
          <NavLink to="/donors" onClick={closeMenu} className="navbar__link">
            Donors
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/dashboard" onClick={closeMenu} className="navbar__link">
              Dashboard
            </NavLink>
          )}
          <NavLink to="/about" onClick={closeMenu} className="navbar__link">
            About
          </NavLink>

          {isAuthenticated ? (
            <button type="button" className="navbar__cta navbar__cta--ghost" onClick={handleLogout}>
              Log out
            </button>
          ) : (
            <>
              <NavLink to="/login" onClick={closeMenu} className="navbar__link">
                Log in
              </NavLink>
              <NavLink to="/register" onClick={closeMenu} className="navbar__cta">
                Register
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
