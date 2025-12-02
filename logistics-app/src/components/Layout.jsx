import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { FiHome, FiPackage, FiMapPin } from 'react-icons/fi';

const titles = {
  "/": "Panel de Control",
  "/shipments": "Envíos",
  "/tracking": "Rastreo",
};

function Layout() {
  const location = useLocation();
  return (
    <div className="layout">
      <nav className="nav">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
          <FiHome />
          <span>Panel de Control</span>
        </NavLink>
        <NavLink to="/shipments" className={({ isActive }) => (isActive ? 'active' : '')}>
          <FiPackage />
          <span>Envíos</span>
        </NavLink>
        <NavLink to="/tracking" className={({ isActive }) => (isActive ? 'active' : '')}>
          <FiMapPin />
          <span>Rastreo</span>
        </NavLink>
      </nav>
      <main className="content">
        <h1>{titles[location.pathname] || "Dashboard"}</h1>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
