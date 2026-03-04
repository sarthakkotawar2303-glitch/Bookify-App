import React from "react";
import { NavLink } from "react-router-dom";

const NavPage = () => {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark sticky-top shadow-lg"
      style={{
        background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
        backdropFilter: "blur(6px)",
      }}
    >
      <div className="container py-2">
        <NavLink
          to="/"
          className="navbar-brand fw-bold fs-4 d-flex align-items-center gap-2"
          style={{ letterSpacing: "0.5px" }}
        >
          <span
            className="d-inline-flex align-items-center justify-content-center rounded-circle"
            style={{
              width: 36,
              height: 36,
              background: "rgba(255,255,255,0.15)",
              fontSize: 18,
            }}
          >
            📚
          </span>
          Bookify
        </NavLink>

        <button
          className="navbar-toggler border-0 shadow-sm"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#bookifyNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="bookifyNavbar">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4 mt-3 mt-lg-0">
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `nav-link px-3 py-2 rounded-pill transition ${
                    isActive
                      ? "bg-light text-dark fw-semibold shadow-sm"
                      : "text-white opacity-75 hover-opacity-100"
                  }`
                }
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/list"
                className={({ isActive }) =>
                  `nav-link px-3 py-2 rounded-pill transition ${
                    isActive
                      ? "bg-light text-dark fw-semibold shadow-sm"
                      : "text-white opacity-75 hover-opacity-100"
                  }`
                }
              >
                Add Book
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/book/orders"
                className={({ isActive }) =>
                  `nav-link px-3 py-2 rounded-pill transition ${
                    isActive
                      ? "bg-light text-dark fw-semibold shadow-sm"
                      : "text-white opacity-75 hover-opacity-100"
                  }`
                }
              >
                Orders
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavPage;
