import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <div className="navWrap">
      <nav className="nav">
        <div className="nav__brand">
          <div className="nav__logo" />
          <span className="nav__title">Israel Weather</span>
        </div>

        <div className="nav__links">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav__link isActive" : "nav__link"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/history"
            className={({ isActive }) =>
              isActive ? "nav__link isActive" : "nav__link"
            }
          >
            History
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "nav__link isActive" : "nav__link"
            }
          >
            About
          </NavLink>
        </div>
      </nav>
    </div>
  );
}
