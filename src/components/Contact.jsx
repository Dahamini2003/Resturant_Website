import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [status, setStatus] = useState({ type: "", msg: "" });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    if (!form.name.trim()) return "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return "Valid email is required";
    if (!form.message.trim()) return "Message is required";
    return "";
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setStatus({ type: "danger", msg: err });
      return;
    }

    try {
      // TODO: replace with your API call
      // await fetch("/api/contact", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(form) });

      setStatus({ type: "success", msg: "Thanks! We received your message." });
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (e) {
      setStatus({ type: "danger", msg: "Something went wrong. Please try again." });
    }
  };

  return (
    <section id="contact" className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-4">
          <h2 className="fw-bold">Contact Us</h2>
          <p className="text-muted">We usually reply within 24 hours.</p>
        </div>

        <div className="row g-4">
          {/* Form */}
          <div className="col-lg-6">
            {status.msg && (
              <div className={`alert alert-${status.type}`} role="alert">
                {status.msg}
              </div>
            )}

            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <form onSubmit={onSubmit} noValidate>
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={form.name}
                      onChange={onChange}
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={form.email}
                      onChange={onChange}
                      placeholder="you@example.com"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Phone (optional)</label>
                    <input
                      type="tel"
                      className="form-control"
                      name="phone"
                      value={form.phone}
                      onChange={onChange}
                      placeholder="+94 7X XXX XXXX"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Message</label>
                    <textarea
                      className="form-control"
                      rows="4"
                      name="message"
                      value={form.message}
                      onChange={onChange}
                      placeholder="How can we help?"
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-dark w-100">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Map + Info */}
          <div className="col-lg-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body p-0">
                <div style={{ height: 340 }}>
                  <iframe
                    title="map"
                    src="https://www.google.com/maps?q=Colombo%20Sri%20Lanka&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="p-4">
                  <h5 className="fw-bold mb-2">Our Office</h5>
                  <p className="mb-1">Colombo, Sri Lanka</p>
                  <p className="mb-1">Email: hello@example.com</p>
                  <p className="mb-0">Phone: +94 7X XXX XXXX</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
