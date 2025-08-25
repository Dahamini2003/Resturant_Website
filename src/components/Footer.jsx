import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 mt-5">
      <div className="container pb-4">
        <div className="row g-4">
          {/* Brand + social */}
          <div className="col-md-4">
            <Link to="/" className="d-inline-flex align-items-center text-decoration-none text-light mb-3">
              <span
                className="me-2"
                style={{ width: 28, height: 28, background: "#f59e0b", borderRadius: "50%", display: "inline-block" }}
              />
              <span className="fs-5 fw-bold">Savora</span>
            </Link>
            <p className="text-secondary mb-3">
              Fresh &amp; hot meals, made daily. Dine in, take away, or book a table online.
            </p>
            <div className="d-flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-secondary">
                <i className="ri-facebook-circle-fill fs-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-secondary">
                <i className="ri-instagram-line fs-4" />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="text-secondary">
                <i className="ri-tiktok-fill fs-4" />
              </a>
              <a href="mailto:hello@example.com" className="text-secondary">
                <i className="ri-mail-fill fs-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="col-6 col-md-2">
            <h6 className="text-white fw-semibold mb-3">Pages</h6>
            <ul className="list-unstyled">
              <li><Link to="/#about" className="text-secondary text-decoration-none">About</Link></li>
              <li><Link to="/#services" className="text-secondary text-decoration-none">Services</Link></li>
              <li><Link to="/menu" className="text-secondary text-decoration-none">Menu</Link></li>
              <li><Link to="/booking" className="text-secondary text-decoration-none">Reservation</Link></li>
              <li><Link to="/#contact" className="text-secondary text-decoration-none">Contact</Link></li>
            </ul>
          </div>

          {/* Contact info */}
          <div className="col-6 col-md-3">
            <h6 className="text-white fw-semibold mb-3">Contact</h6>
            <ul className="list-unstyled text-secondary">
              <li>Colombo, Sri Lanka</li>
              <li>+94 7X XXX XXXX</li>
              <li>hello@example.com</li>
              <li>Open: 10.00–22.00 (Mon–Sun)</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-md-3">
            <h6 className="text-white fw-semibold mb-3">Newsletter</h6>
            <p className="text-secondary">Get weekly offers and news.</p>
            <form onSubmit={(e) => e.preventDefault()} className="d-flex gap-2">
              <input
                type="email"
                className="form-control bg-dark text-light border-secondary"
                placeholder="you@example.com"
              />
              <button type="submit" className="btn btn-warning fw-semibold">Join</button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-top border-secondary-subtle">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center py-3 gap-2">
          <small className="text-secondary">© {new Date().getFullYear()} Savora. All rights reserved.</small>
          <div className="d-flex gap-3">
            <Link to="/terms" className="text-secondary text-decoration-none">Terms</Link>
            <Link to="/privacy" className="text-secondary text-decoration-none">Privacy</Link>
            <a href="mailto:hello@example.com" className="text-secondary text-decoration-none">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
