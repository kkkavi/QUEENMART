import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Commponents/Navbar";
import Home from "./Commponents/Home";
import Shop from "./Commponents/Shop";
import Cart from "./Commponents/Cart";
import About from "./Commponents/About";
import Contact from "./Commponents/Contact";

function App() {

  // 🛒 Cart State
  const [cart, setCart] = useState([]);

  // ➕ Add To Cart
  const addToCart = (product, quantity) => {

    quantity = Number(quantity);

    setCart((prevCart) => {

      const existingProduct = prevCart.find(
        item => item.id === product.id
      );

      if (existingProduct) {
        // Increase quantity if already exists
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Add new product
        return [...prevCart, { ...product, quantity }];
      }

    });
  };

  // ➕ Increase Quantity (Inside Cart)
  const increaseQty = (id) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // ➖ Decrease Quantity (Minimum 1)
  const decreaseQty = (id) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  return (
    <Router>

      {/* Navbar with cart count */}
      <Navbar cartCount={cart.length} />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/shop"
          element={<Shop addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />
          }
        />
        <Route path="/About"element={<About/>}/>
         <Route path="/contact"element={<Contact/>}/>


      </Routes>
     

    </Router>
  );
}

export default App;