import React, { useState } from "react";
import "./Shop.css";

import tomato from "../assets/Tomato.jpg";
import apple from "../assets/Apple.jpg";
import rice from "../assets/Rices.jpg";
import oil from "../assets/soil.jpg";
import milk from "../assets/Dairy.jpg";
import snacks from "../assets/Snaks.jpg";
import Onion from "../assets/Onion.jpg";
import Bannan from "../assets/Bannan.jpg";
import Wheat from "../assets/Wheat.jpg";
import Butter from "../assets/Butter.jpg";

function Shop({ addToCart }) {

  const [search, setSearch] = useState("");
  const [quantities, setQuantities] = useState({});

  const products = [
    { id: 1, name: "Tomato", price: 40, img: tomato },
    { id: 2, name: "Apple", price: 120, img: apple },
    { id: 3, name: "Rice", price: 60, img: rice },
    { id: 4, name: "Oil", price: 150, img: oil },
    { id: 5, name: "Milk", price: 25, img: milk },
    { id: 6, name: "Chips", price: 20, img: snacks },
    { id: 7, name: "Onion", price: 35, img: Onion },
    { id: 8, name: "Banana", price: 50, img: Bannan },
    { id: 9, name: "Wheat", price: 70, img: Wheat },
    { id: 10, name: "Butter", price: 45, img: Butter }
  ];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleQuantityChange = (id, value) => {
    setQuantities({
      ...quantities,
      [id]: Number(value)
    });
  };

  return (
    <div className="shop">

      <h1>Shop Products 🛒</h1>

      <input
        type="text"
        placeholder="Search products..."
        className="search-bar"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="product-container">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">

            <img src={product.img} alt={product.name} />

            <h3>{product.name}</h3>
            <p>₹{product.price}</p>

            <input 
              type="number" 
              min="1"
              className="qty"
              value={quantities[product.id] || 1}
              onChange={(e) =>
                handleQuantityChange(product.id, e.target.value)
              }
            />

            <button 
              onClick={() =>
                addToCart(product, quantities[product.id] || 1)
              }
            >
              Add to Cart
            </button>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Shop;