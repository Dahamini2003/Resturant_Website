import React from "react";
import { Link } from "react-router-dom";

/* IMPORTANT: This file should contain ONLY ONE export default function Hero */
export default function Hero({ image }) {
  return (
    <header className="hero position-relative overflow-hidden">
      {/* full-bleed background image */}
      
      <div
        className="hero-media"
        style={{ backgroundImage: `url(${image})` }}
        aria-hidden="true"
      />

      <div className="container position-relative">
        <div className="row align-items-center">
          <div className="col-lg-7 py-5 py-lg-0">

            <h1 className="display-3 fw-bolder lh-1 mb-3 hero-title">
              Welcome Back <br className="d-none d-md-block" /> to Savora
            </h1>

            <p className="lead mb-4">
              Fresh ingredients, bold flavors, comfy vibes. Quo earum debitis,
              vel sapiente dicta sequi labore porro pariatur harum expedita.
            </p>

            <div className="d-flex flex-wrap align-items-center gap-3">
          <Link to="/booking" className="btn btn-warning btn-lg rounded-pill px-4 fw-semibold">
            Reservation
          </Link>
          <Link to="/menu" className="btn btn-link btn-lg text-decoration-none fw-semibold">
            Open Menu <span aria-hidden>→</span>
          </Link>
        </div>
          </div>
          <div className="col-lg-5 d-none d-lg-block" />
        </div>
      </div>

      <a href="#menu" className="scroll-indicator text-decoration-none">scroll</a>
    </header>
  );
}
