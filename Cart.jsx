import React, { useState } from "react";
import "./Cart.css";

function Cart({ cart, increaseQty, decreaseQty }) {

  const [paymentDone, setPaymentDone] = useState(false);

  const grandTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePayment = () => {
    setPaymentDone(true);
  };

  if (paymentDone) {
    return (
      <div className="cart-page">
        <h1>🎉 Payment Successful!</h1>
        <p>Thank you for shopping at Queen Kitchen Mart 👑</p>
      </div>
    );
  }

  return (
    <div className="cart-page">

      <h2>Your Cart 🛍</h2>

      {cart.length === 0 ? (
        <p className="empty">No items in cart</p>
      ) : (
        <>
          <div className="cart-container">

            {cart.map(item => (
              <div key={item.id} className="cart-card">

                <img src={item.img} alt={item.name} />

                <div className="cart-details">
                  <h3>{item.name}</h3>
                  <p>Price: ₹{item.price}</p>

                  <div className="qty-controls">
                    <button onClick={() => decreaseQty(item.id)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQty(item.id)}>+</button>
                  </div>

                  <p className="item-total">
                    Total: ₹{item.price * item.quantity}
                  </p>
                </div>

              </div>
            ))}

          </div>

          <h2 className="grand-total">
            Grand Total: ₹{grandTotal}
          </h2>

          <button 
            className="pay-btn"
            onClick={handlePayment}
          >
            Pay ₹{grandTotal}
          </button>
        </>
      )}

    </div>
  );
}

export default Cart;