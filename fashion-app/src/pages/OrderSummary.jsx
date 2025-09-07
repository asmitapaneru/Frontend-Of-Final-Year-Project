// src/pages/OrderSummary.jsx
import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { Link } from 'react-router-dom';
import './OrderSummary.css';

const OrderSummary = () => {
  const { cartItems, getTotalPrice, clearCart } = useCart();

useEffect(() => {
  clearCart();
}, [clearCart]);
 
  const totalPrice = getTotalPrice();

  return (
    <div className="summary-container">
      <h2 className="summary-title">🎉 Order Placed Successfully!</h2>
      <p className="summary-subtitle">Here’s your order summary:</p>

      <div className="summary-items">
        {cartItems.map((item) => (
          <div key={`${item.id}-${item.size}`} className="summary-item">
            <img src={item.image} alt={item.name} className="summary-image" />
            <div>
              <p><strong>{item.name}</strong></p>
              <p>Size: {item.size}</p>
              <p>Qty: {item.quantity}</p>
              <p>Price: Rs. {item.price * item.quantity}</p>
            </div>
          </div>
        ))}
      </div>

      <h3 className="summary-total">Total Paid: Rs. {totalPrice}</h3>

      <Link to="/">
        <button className="summary-home-btn">Back to Home</button>
      </Link>
    </div>
  );
};

export default OrderSummary;
