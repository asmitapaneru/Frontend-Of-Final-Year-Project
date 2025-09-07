// src/pages/Payment.jsx
import React from 'react';
import './Payment.css';
import { useCart } from '../context/CartContext';

const Payment = () => {
  const { cartItems } = useCart();

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 0 ? 5 : 0;
  const total = subtotal + shipping;

  return (
    <div className="payment-container">
      <h2>Payment Details</h2>

      <div className="payment-content">
        {/* Order Summary */}
        <div className="order-summary">
          <h3>Order Summary</h3>
          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <ul>
              {cartItems.map((item, index) => (
                <li key={index}>
                  {item.name} (x{item.quantity}) - Rs.{item.price * item.quantity}
                </li>
              ))}
            </ul>
          )}
          <p><strong>Subtotal:</strong> Rs.{subtotal}</p>
          <p><strong>Shipping:</strong> Rs.{shipping}</p>
          <p><strong>Total:</strong> Rs.{total}</p>
        </div>

        {/* Payment Form */}
        <div className="payment-form">
          <h3>Card Details</h3>
          <form>
            <input type="text" placeholder="Full Name" required />
            <input type="text" placeholder="Card Number" required />
            <div className="row">
              <input type="text" placeholder="MM/YY" required />
              <input type="text" placeholder="CVV" required />
            </div>
            <button type="submit">Place Order</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Payment;
