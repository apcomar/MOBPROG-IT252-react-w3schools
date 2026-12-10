import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const navItems = [
    { path: "/", label: "Home" },
    { path: "/gallery", label: "Gallery" },
    { path: "/guestbook", label: "Guestbook & Contact" },
    { path: "/resources", label: "Resources" },
  ];

  return (
    <header className="hextech-header">
      <div className="hextech-welcome">WELCOME, SUMMONER</div>
      <nav className="hextech-nav" aria-label="Main Navigation">
        {navItems.map(({ path, label }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              isActive ? "hextech-nav-btn active" : "hextech-nav-btn"
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
};

export default Navbar;