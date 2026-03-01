import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

import img from "../assets/img.png";
import Veg from "../assets/vegetables.jpg";
import Fruit from "../assets/Fruits.jpg";
import Rice from "../assets/Rice.jpg";
import Oil from "../assets/Oil.jpg";
import Sncaks from "../assets/Snaks.jpg";
import Dairy from "../assets/Dairy.jpg";

function Home() {
  const navigate = useNavigate();

  const categories = [
    { id: 1, name: "Vegetables", img: Veg },
    { id: 2, name: "Fruits", img: Fruit },
    { id: 3, name: "Rice & Grains", img: Rice },
    { id: 4, name: "Oil & Masala", img: Oil },
    { id: 5, name: "Snacks", img: Sncaks },
    { id: 6, name: "Dairy", img: Dairy }
  ];

  return (
    <div className="home">

      {/* Who We Are */}
      <section className="about-section">
        <h1>Who We Are</h1>

        <p>
          Queen Kitchen Mart is your trusted neighborhood grocery store
          delivering fresh and quality products every day.
        </p>

        <p>
          We provide vegetables, fruits, grains, and daily kitchen essentials
          at the best affordable prices.
        </p>

        <p>
          Our mission is to make grocery shopping simple, fast, and reliable
          for every family.
        </p>

        <img src={img} alt="Store" className="about-image" />
      </section>

      {/* Category Section */}
      <section className="category-section">
        <h2>Shop by Category</h2>

        <div className="card-container">
          {categories.map((item) => (
            <div
              key={item.id}
              className="card"
              onClick={() => navigate("/shop")}
            >
              <img src={item.img} alt={item.name} />
              <h3>{item.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Nature Section */}
      <section className="nature-section">
        <h3 className="nature-title">Goodness of Nature 🌿</h3>
        <p className="nature-text">
          More than 80+ products across 10+ categories. <br />
          All are Natural and Wholesome.
        </p>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h3>Queen Kitchen Mart 👑</h3>
        <p>Fresh Groceries | Quality Products | Best Prices</p>
        <p>© 2026 All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default Home;