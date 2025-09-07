// import React from 'react';
// import { useCart } from '../context/CartContext.jsx';
// import './Cart.css';
// import { Link } from 'react-router-dom';
// import { toast } from 'react-toastify';

// const Cart = () => {
//   const {
//     cartItems,
//     removeFromCart,
//     incrementQuantity,
//     decrementQuantity,
//     updateQuantity,
//   } = useCart();

//   const totalPrice = cartItems.reduce(
//     (acc, item) => acc + item.price * item.quantity,
//     0
//   );

//   const handleQuantityChange = (id, size, value) => {
//     let qty = parseInt(value);
//     if (isNaN(qty) || qty < 1) qty = 1;
//     if (qty > 99) qty = 99;
//     updateQuantity(id, size, qty);
//   };

//   const handleRemove = (item) => {
//     removeFromCart({ id: item.id, size: item.size });
//     toast.info(`${item.name} (Size: ${item.size}) removed from cart`);
//   };

//   return (
//     <div className="cart-container">
//       <h2 className="cart-title">Your Cart</h2>

//       {cartItems.length === 0 ? (
//         <p className="cart-empty">Your cart is empty.</p>
//       ) : (
//         <div>
//           {cartItems.map((item) => (
//             <div key={`${item.id}-${item.size}`} className="cart-item">
//               <div className="cart-item-info">
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className="cart-item-image"
//                 />
//                 <div>
//                   <h4 className="cart-item-name">{item.name}</h4>
//                   <p className="cart-item-price">Rs. {item.price}</p>
//                   <p className="cart-item-size">Size: {item.size}</p>
//                 </div>
//               </div>

//               <div className="cart-quantity-controls">
//                 <button
//                   onClick={() => decrementQuantity(item.id, item.size)}
//                   className="qty-btn"
//                   disabled={item.quantity === 1}
//                 >
//                   -
//                 </button>
//                 <input
//                   type="number"
//                   className="qty-input"
//                   min="1"
//                   max="99"
//                   value={item.quantity}
//                   onChange={(e) =>
//                     handleQuantityChange(item.id, item.size, e.target.value)
//                   }
//                 />
//                 <button
//                   onClick={() => incrementQuantity(item.id, item.size)}
//                   className="qty-btn"
//                 >
//                   +
//                 </button>
//               </div>

//               <div className="cart-remove-btn-container">
//                 <button
//                   onClick={() => handleRemove(item)}
//                   className="remove-btn"
//                 >
//                   Remove
//                 </button>
//               </div>
//             </div>
//           ))}

//           <h3 className="cart-total">Total: Rs. {totalPrice}</h3>

//           <div className="cart-checkout-container">
//             <Link to="/payment">
//               <button className="checkout-btn">Proceed to Payment</button>
//             </Link>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Cart;

import React from 'react';
import { useCart } from '../context/CartContext.jsx';
import './Cart.css';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    incrementQuantity,
    decrementQuantity,
    updateQuantity,
  } = useCart();

  // Calculate total price dynamically
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // Handle quantity change (manual input)
  const handleQuantityChange = (id, size, value) => {
    let qty = parseInt(value);
    if (isNaN(qty) || qty < 1) qty = 1;
    if (qty > 99) qty = 99;
    updateQuantity(id, size, qty);
  };

  // Remove product from cart
  const handleRemove = (item) => {
    removeFromCart({ id: item.id, size: item.size });
    toast.info(`${item.name} (Size: ${item.size}) removed from cart`);
  };

  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="cart-empty">Your cart is empty.</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key={`${item.id}-${item.size}`} className="cart-item">
              
              {/* Product Image and Info */}
              <div className="cart-item-info">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />
                <div>
                  <h4 className="cart-item-name">{item.name}</h4>
                  <p className="cart-item-price">Rs. {item.price}</p>
                  <p className="cart-item-size">Size: {item.size}</p>
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="cart-quantity-controls">
                <button
                  onClick={() => decrementQuantity(item.id, item.size)}
                  className="qty-btn"
                  disabled={item.quantity === 1}
                >
                  -
                </button>
                <input
                  type="number"
                  className="qty-input"
                  min="1"
                  max="99"
                  value={item.quantity}
                  onChange={(e) =>
                    handleQuantityChange(item.id, item.size, e.target.value)
                  }
                />
                <button
                  onClick={() => incrementQuantity(item.id, item.size)}
                  className="qty-btn"
                >
                  +
                </button>
              </div>

              {/* Remove Button */}
              <div className="cart-remove-btn-container">
                <button
                  onClick={() => handleRemove(item)}
                  className="remove-btn"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* Total Price */}
          <h3 className="cart-total">Total: Rs. {totalPrice}</h3>

          {/* Checkout Button */}
          <div className="cart-checkout-container">
            <Link to="/payment">
              <button className="checkout-btn">Proceed to Payment</button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
