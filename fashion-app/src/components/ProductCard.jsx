// import React, { useState } from 'react';
// import './ProductCard.css';
// import { useCart } from '../context/CartContext';
// import { useWishlist } from '../context/WishlistContext';
// import { Link } from 'react-router-dom';

// const ProductCard = ({ product }) => {
//   const { addToCart } = useCart();
//   const { addToWishlist } = useWishlist();

//   const [size, setSize] = useState('M');
//   const [quantity, setQuantity] = useState(1);

//   const handleAddToCart = () => {
//     const productWithSelection = {
//       ...product,
//       size,
//       quantity,
//     };
//     addToCart(productWithSelection);
//   };

//   const handleAddToWishlist = () => {
//     addToWishlist(product);
//     alert(`${product.name} added to wishlist!`);
//   };

//   return (
//     <div className="product-card">
//       <Link to={`/product/${product.id}`}>
//         <img src={product.image} alt={product.name} />
//       </Link>
//       <h3>{product.name}</h3>
//       <p>Rs.{product.price}</p>

//       <div className="product-options">
//         <label>
//           Size:
//           <select value={size} onChange={(e) => setSize(e.target.value)}>
//             <option value="S">S</option>
//             <option value="M">M</option>
//             <option value="L">L</option>
//           </select>
//         </label>

//         <label>
//           Qty:
//           <input
//             type="number"
//             min="1"
//             value={quantity}
//             onChange={(e) => setQuantity(parseInt(e.target.value))}
//           />
//         </label>
//       </div>

//       <div className="card-buttons">
//         <button className="add-to-cart-btn" onClick={handleAddToCart}>
//           🛒 Add to Cart
//         </button>
//         <button className="wishlist-btn" onClick={handleAddToWishlist}>
//           ❤️ Wishlist
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;

import React, { useState } from 'react';
import './ProductCard.css';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();

  const [size, setSize] = useState('M');
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    const productWithSelection = {
      ...product,
      size,
      quantity,
    };
    addToCart(productWithSelection);
  };

  const handleAddToWishlist = () => {
    addToWishlist(product);
    alert(`${product.name} added to wishlist!`);
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.name} className="product-img" />
      </Link>
      <h3>{product.name}</h3>
      <p>Rs.{product.price}</p>

      <div className="product-options">
        <label>
          Size:
          <select value={size} onChange={(e) => setSize(e.target.value)}>
            <option value="S">S</option>
            <option value="M">M</option>
            <option value="L">L</option>
          </select>
        </label>

        <label>
          Qty:
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value))}
          />
        </label>
      </div>

      <div className="card-buttons">
        <button className="add-to-cart-btn" onClick={handleAddToCart}>
          🛒 Add to Cart
        </button>
        <button className="wishlist-btn" onClick={handleAddToWishlist}>
          ❤️ Wishlist
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
