import React from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Hero from "./components/Hero";
import Booking from "./components/Booking";
import heroImg from "./assets/hero.jpg";
import Menu from "./components/Menu";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";



/* Smooth-scroll to in-page anchors like /#about, /#services */
function ScrollToHash() {
  const location = useLocation();
  React.useEffect(() => {
    if (!location.hash) return;

    const id = location.hash.slice(1);

    // Try now; if element isn’t ready yet (route just changed), try on next tick.
    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        setTimeout(() => {
          const el2 = document.getElementById(id);
          if (el2) el2.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 0);
      }
    };

    tryScroll();
  }, [location]);

  return null;
}

export default function App() {
  return (
    <>
      <SiteNav />
      <ScrollToHash />
      <Routes>
        {/* ✅ Only one "/" route — renders Hero + sections */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

/* Home = Hero + sections so anchors exist on the page */
function Home() {
  return (
    <>
      <Hero image={heroImg} />
      <About asSection id="about" />
      <Services asSection id="services" />
      <Contact id="contact" />
      <Footer/>
    </>
  );
}

function SiteNav() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <span className="brand-mark rounded-circle"></span>
          <span className="fw-bold">Savora</span>
          <small className="text-muted d-none d-sm-inline">• fresh &amp; hot</small>
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false"
                aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            {/* These scroll on the home page */}
            <li className="nav-item"><Link className="nav-link" to="/#about">About Us</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/#services">Services</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/menu">Menu</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
            <li className="nav-item ms-lg-3">
              <Link className="btn btn-warning rounded-pill px-4 fw-semibold" to="/booking">
                Reservation
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}


function NotFound() {
  return (
    <div className="container py-5">
      <h1 className="fw-bold">404</h1>
      <p>Page not found. <Link to="/">Go Home</Link></p>
    </div>
  );
}
