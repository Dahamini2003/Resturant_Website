import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const SERVICES = [
  { icon: "", title: "Dine-In",        desc: "Cozy ambiance, friendly staff, and freshly plated dishes." },
  { icon: "", title: "Takeaway",       desc: "Order ahead and pick up—hot, sealed, and ready to enjoy." },
  { icon: "", title: "Delivery",        desc: "Fast local delivery with secure packaging and tracking." },
  { icon: "", title: "Private Events",  desc: "Birthdays, proposals, company dinners—custom menus available." },
  { icon: "", title: "Catering",     desc: "Buffet or plated service for small and large gatherings." },
  { icon: "", title: "Online Order",    desc: "Seamless ordering with options for special requests." },
];

export default function Services({ asSection = false, id = "services" }) {
  // Only scroll to top when this is used as a standalone page
  useEffect(() => { if (!asSection) window.scrollTo(0, 0); }, [asSection]);

  return (
    <section id={id} className="py-5 bg-light scroll-target">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-4">
          <span className="badge text-bg-warning rounded-pill mb-2">Our Services</span>
          <h2 className="display-6 fw-bold mb-2">Made for every occasion</h2>
          <p className="text-muted mb-0">
            From quick bites to big nights—Savora’s got you covered.
          </p>
        </div>

        {/* Cards */}
        <div className="row g-4">
          {SERVICES.map((s, i) => (
            <div key={i} className="col-12 col-sm-6 col-lg-4">
              <div className="card border-0 shadow-sm h-100 service-card">
                <div className="card-body">
                  <div className="service-icon mb-3">{s.icon}</div>
                  <h5 className="fw-semibold mb-1">{s.title}</h5>
                  <p className="text-muted small mb-0">{s.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-5">
          <Link to="/menu" className="btn btn-warning rounded-pill px-4 fw-semibold me-2">
            Explore Menu
          </Link>
          <Link to="/booking" className="btn btn-outline-secondary rounded-pill px-4">
            Book a Table
          </Link>
        </div>
      </div>
    </section>
  );
}
