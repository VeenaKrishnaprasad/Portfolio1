import React from "react";
import { Link } from "react-router-dom";
import logo from "./Logo.png";
import logo1 from "./Veena_Logo1.png";

export function Menu() {
  return (
    <nav className="navbar navbar-expand-lg navbarbg">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          <img src={logo1} alt="Templates by Veena" width="90" height="95" />
        </Link>

        <button
          className="navbar-toggler text-white"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item navitem">
              <Link className="nav-link active text-white" to="/">Home</Link>
            </li>
            <li className="nav-item navitem">
              <a className="nav-link text-white" href="#about">About</a>
            </li>
            <li className="nav-item navitem">
              <a className="nav-link text-white" href="#experience">Skills</a>
            </li>
            <li className="nav-item navitem">
              <a className="nav-link text-white" href="#contactme">Contact Me</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}