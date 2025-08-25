// src/components/About.jsx
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import aboutImg from "../assets/about.jpg";

export default function About({ asSection = false, id }) {
  useEffect(() => {
    if (!asSection) window.scrollTo(0, 0);
  }, [asSection]);

  return (
    <section id={id} className="py-5">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <img
              src={aboutImg}
              alt="Our kitchen and team"
              className="img-fluid rounded-4 shadow-sm object-cover w-100"
              style={{ maxHeight: 420 }}
            />
          </div>

          <div className="col-lg-6">
            <span className="badge text-bg-warning rounded-pill mb-2">About Us</span>
            <h2 className="display-6 fw-bold mb-3">Fresh, local &amp; made with love</h2>
            <p className="text-muted">
              We’re a neighborhood restaurant focused on honest cooking and warm hospitality.
              From farm-fresh produce to daily-baked breads, everything is crafted in-house.
            </p>

            <ul className="list-unstyled small mb-4">
              <li className="mb-2">✓ Farm-to-table ingredients</li>
              <li className="mb-2">✓ Seasonal menu</li>
              <li className="mb-2">✓ Veg &amp; gluten-free options</li>
              <li className="mb-2">✓ Takeaway &amp; delivery</li>
            </ul>

            <div className="d-flex flex-wrap gap-3">
              <Link to="/booking" className="btn btn-warning rounded-pill px-4 fw-semibold">
                Book a Table
              </Link>
              <Link to="/menu" className="btn btn-outline-secondary rounded-pill px-4">
                See Menu
              </Link>
            </div>
          </div>
        </div>

        {/* Stats (optional) */}
        <div className="row text-center g-3 mt-5">
          <div className="col-6 col-md-3"><div className="card border-0 shadow-sm p-4 h-100"><div className="about-stat">5+</div><div className="text-muted small">Years Serving</div></div></div>
          <div className="col-6 col-md-3"><div className="card border-0 shadow-sm p-4 h-100"><div className="about-stat">1500+</div><div className="text-muted small">Happy Reviews</div></div></div>
          <div className="col-6 col-md-3"><div className="card border-0 shadow-sm p-4 h-100"><div className="about-stat">40+</div><div className="text-muted small">Menu Items</div></div></div>
          <div className="col-6 col-md-3"><div className="card border-0 shadow-sm p-4 h-100"><div className="about-stat">100%</div><div className="text-muted small">Fresh Produce</div></div></div>
        </div>
      </div>
    </section>
  );
}
