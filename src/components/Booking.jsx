import React from "react";

export default function Booking() {
  const submit = (e) => {
    e.preventDefault();
    alert("Booking request sent! We’ll contact you shortly.");
  };

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h1 className="mb-4 fw-bold">Book a Table</h1>
        <div className="row g-4">
          <div className="col-lg-7">
            <form onSubmit={submit} className="card border-0 shadow-sm p-4">
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Name</label>
                  <input className="form-control" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Phone</label>
                  <input className="form-control" type="tel" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Date</label>
                  <input className="form-control" type="date" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Time</label>
                  <input className="form-control" type="time" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Guests</label>
                  <select className="form-select" defaultValue="2">
                    {[...Array(10)].map((_, i) => (
                      <option key={i+1} value={i+1}>{i+1}</option>
                    ))}
                  </select>
                </div>
                <div className="col-12">
                  <label className="form-label">Notes (optional)</label>
                  <textarea className="form-control" rows="3" />
                </div>
                <div className="col-12">
                  <button className="btn btn-warning px-4 rounded-pill fw-semibold">
                    Confirm Reservation
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div className="col-lg-5">
            <div className="card border-0 shadow-sm p-4 h-100">
              <h5 className="mb-3">Opening Hours</h5>
              <p className="mb-2">Mon–Fri: 11:00 – 22:00</p>
              <p className="mb-2">Sat–Sun: 10:00 – 23:00</p>
              <hr />
              <h5 className="mb-3">Contact</h5>
              <p className="mb-1">📞 +94 77 123 4567</p>
              <p className="mb-0">📍 123 Tasty Street, Colombo</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
