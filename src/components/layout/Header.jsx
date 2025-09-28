import { useState, useContext } from "react";
import { HashLink } from "react-router-hash-link";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import logoImage from "./assets/logo.png";
import "./header.css";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../pages/Login/authContext";

const Header = ({ navLinks }) => {
  const [isNavExpanded, setIsNavExpanded] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/home");
  };

  return (
    <header>
      <nav className="container grid nav-bar">
        {/* Logo */}
        <HashLink className="nav-bar-logo" to="/">
          <img src={logoImage} alt="Little Lemon logo" />
        </HashLink>

        {/* Hamburger for mobile */}
        <button
          className="nav-bar-hamburger"
          type="button"
          onClick={() => setIsNavExpanded(!isNavExpanded)}
        >
          {isNavExpanded ? (
            <FontAwesomeIcon icon={faXmark} />
          ) : (
            <FontAwesomeIcon icon={faBars} />
          )}
        </button>

        {/* Nav Links */}
        <ul
          className={isNavExpanded ? "nav-bar-links expanded" : "nav-bar-links"}
        >
          {navLinks.map((navLink) => (
            <li
              key={navLink.name}
              onClick={() => setIsNavExpanded(false)}
              className="hover-underline-animation"
            >
              {navLink.hashLink ? (
                <HashLink to={navLink.path}>{navLink.name}</HashLink>
              ) : (
                <Link to={navLink.path}>{navLink.name}</Link>
              )}
            </li>
          ))}

          {/* ✅ Auth Section */}
          <li className="auth-section">
            {user ? (
              <>
                <span className="welcome-text">Welcome, {user.email}</span>
                <button className="auth-btn" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <button
                className="auth-btn"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
