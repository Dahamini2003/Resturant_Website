import React, { useMemo, useState, useEffect } from "react";

const ITEMS = [
  { id: 1,  name: "Garlic Bread",       category: "Starters", price: 890,  desc: "Toasted with herbed butter." },
  { id: 2,  name: "Caesar Salad",       category: "Starters", price: 1450, desc: "Crisp romaine, parmesan, croutons." },
  { id: 3,  name: "Margherita Pizza",   category: "Mains",    price: 2450, desc: "Tomato, basil, mozzarella." },
  { id: 4,  name: "Grilled Chicken",    category: "Mains",    price: 2750, desc: "Smoky, juicy, with sides." },
  { id: 5,  name: "Brownie Sundae",     category: "Desserts", price: 1200, desc: "Warm brownie, ice cream, fudge." },
  { id: 6,  name: "Cheesecake",         category: "Desserts", price: 1350, desc: "Classic, creamy, berry coulis." },
  { id: 7,  name: "Iced Latte",         category: "Drinks",   price: 950,  desc: "Smooth espresso, milk, ice." },
  { id: 8,  name: "Fresh Lime Soda",    category: "Drinks",   price: 750,  desc: "Zesty and refreshing." },
];

const CATS = ["All", "Starters", "Mains", "Desserts", "Drinks"];

export default function Menu() {
  const [cat, setCat] = useState("All");

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const list = useMemo(
    () => (cat === "All" ? ITEMS : ITEMS.filter(i => i.category === cat)),
    [cat]
  );

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
          <div>
            <h1 className="fw-bold mb-1">Our Menu</h1>
            <div className="text-muted">Tasty picks made fresh daily.</div>
          </div>
          <div className="btn-group" role="group" aria-label="Filter menu by category">
            {CATS.map(c => (
              <button
                key={c}
                type="button"
                className={`btn ${cat === c ? "btn-warning" : "btn-outline-secondary"}`}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="row g-4">
          {list.map(item => (
            <div key={item.id} className="col-12 col-sm-6 col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="card-title mb-0">{item.name}</h5>
                    <span className="badge text-bg-warning fs-6">Rs {item.price}</span>
                  </div>
                  <p className="card-text text-muted flex-grow-1">{item.desc}</p>
                  <span className="small text-uppercase text-secondary">{item.category}</span>
                </div>
              </div>
            </div>
          ))}
          {list.length === 0 && (
            <div className="col-12">
              <div className="alert alert-info">No items in this category.</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
