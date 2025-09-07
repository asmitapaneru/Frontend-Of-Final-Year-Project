// import React, { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import { useCart } from '../context/CartContext';
// import axios from 'axios';
// import './ProductDetail.css'; // Optional for styling

// const ProductDetail = () => {
//   const { id } = useParams();
//   const { addToCart } = useCart();

//   const [product, setProduct] = useState(null);
//   const [selectedSize, setSelectedSize] = useState('');
//   const [loading, setLoading] = useState(true);

//   // ✅ Fetch product details from Laravel API
//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const response = await axios.get(`http://127.0.0.1:8000/api/products/${id}`);
//         setProduct(response.data);
//       } catch (error) {
//         console.error('Error fetching product:', error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProduct();
//   }, [id]);

//   if (loading) return <p>Loading product...</p>;
//   if (!product) return <p>Product not found.</p>;

//   const handleAddToCart = () => {
//     if (!selectedSize) {
//       alert('Please select a size');
//       return;
//     }
//     addToCart({ ...product, size: selectedSize, quantity: 1 });
//   };

//   return (
//     <div className="product-detail">
//       {/* Product Image */}
//       <img src={product.image} alt={product.title} className="product-image" />

//       {/* Product Info */}
//       <div className="product-info">
//         <h2>{product.title}</h2>
//         <p className="price">Rs.{product.price}</p>
//         <p>{product.description}</p>

//         {/* Size Selection */}
//         {product.sizes && product.sizes.length > 0 && (
//           <div className="size-selector">
//             <label htmlFor="size-select">Size:</label>
//             <select
//               id="size-select"
//               value={selectedSize}
//               onChange={(e) => setSelectedSize(e.target.value)}
//             >
//               <option value="">Select Size</option>
//               {product.sizes.map((size) => (
//                 <option key={size} value={size}>
//                   {size}
//                 </option>
//               ))}
//             </select>
//           </div>
//         )}

//         {/* Add to Cart */}
//         <button className="add-cart-btn" onClick={handleAddToCart}>
//           Add to Cart
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ProductDetail;

// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { useCart } from '../context/CartContext';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import './ProductDetail.css';

// const ProductDetail = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { addToCart } = useCart();

//   const [product, setProduct] = useState(null);
//   const [selectedSize, setSelectedSize] = useState('');
//   const [quantity, setQuantity] = useState(1);
//   const [loading, setLoading] = useState(true);

//   // ✅ Fetch product details from Laravel API
//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const response = await axios.get(`http://127.0.0.1:8000/api/products/${id}`);
//         setProduct(response.data);
//       } catch (error) {
//         console.error('Error fetching product:', error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProduct();
//   }, [id]);

//   if (loading) return <p>Loading product...</p>;
//   if (!product) return <p>Product not found.</p>;

//   const handleAddToCart = () => {
//     if (!selectedSize) {
//       toast.error('Please select a size');
//       return;
//     }
//     addToCart({ ...product, size: selectedSize, quantity });
//     toast.success(`${product.title} (Size: ${selectedSize}) added to cart`);
//   };

//   return (
//     <div className="product-detail-page">
//       {/* Go Back Button */}
//       <button className="go-back-btn" onClick={() => navigate(-1)}>
//         ← Go Back
//       </button>

//       <div className="product-detail-container">
//         {/* Product Image */}
//         <img src={product.image} alt={product.title} className="detail-image" />

//         {/* Product Info */}
//         <div className="detail-info">
//           <h2>{product.title}</h2>
//           <p className="detail-price">Rs. {product.price}</p>
//           <p className="detail-desc">{product.description}</p>

//           <div className="detail-actions">
//             {/* Size Selector */}
//             {product.sizes && product.sizes.length > 0 && (
//               <select
//                 className="size-select"
//                 value={selectedSize}
//                 onChange={(e) => setSelectedSize(e.target.value)}
//               >
//                 <option value="">Select Size</option>
//                 {product.sizes.map((size) => (
//                   <option key={size} value={size}>
//                     {size}
//                   </option>
//                 ))}
//               </select>
//             )}

//             {/* Quantity Selector */}
//             <input
//               type="number"
//               min="1"
//               max="99"
//               value={quantity}
//               onChange={(e) => setQuantity(Math.max(1, Math.min(99, Number(e.target.value))))}
//             />

//             {/* Add to Cart Button */}
//             <button className="detail-add-btn" onClick={handleAddToCart}>
//               Add to Cart
//             </button>

//             {/* Buy Now Button */}
//             <button className="detail-buy-btn" onClick={() => navigate('/payment')}>
//               Buy Now
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetail;

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';
import productsData from '../data/products'; // import local products
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  // ✅ Fetch product details from local productsData
  useEffect(() => {
    const foundProduct = productsData.find(
      (item) => item.id === parseInt(id, 10)
    );
    setProduct(foundProduct || null);
  }, [id]);

  if (!product) return <p>Product not found.</p>;

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }
    addToCart({ ...product, size: selectedSize, quantity });
    toast.success(`${product.title} (Size: ${selectedSize}) added to cart`);
  };

  return (
    <div className="product-detail-page">
      {/* ✅ Go Back Button */}
      <button className="go-back-btn" onClick={() => navigate(-1)}>
        ← Go Back
      </button>

      <div className="product-detail-container">
        {/* Product Image */}
        <img src={product.image} alt={product.title} className="detail-image" />

        {/* Product Info */}
        <div className="detail-info">
          <h2>{product.title}</h2>
          <p className="detail-price">Rs. {product.price}</p>
          <p className="detail-desc">{product.description}</p>

          <div className="detail-actions">
            {/* ✅ Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <select
                className="size-select"
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
              >
                <option value="">Select Size</option>
                {product.sizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            )}

            {/* ✅ Quantity Selector */}
            <input
              type="number"
              min="1"
              max="99"
              value={quantity}
              onChange={(e) =>
                setQuantity(Math.max(1, Math.min(99, Number(e.target.value))))
              }
            />

            {/* ✅ Add to Cart Button */}
            <button className="detail-add-btn" onClick={handleAddToCart}>
              Add to Cart
            </button>

            {/* ✅ Buy Now Button */}
            <button
              className="detail-buy-btn"
              onClick={() => {
                if (!selectedSize) {
                  toast.error('Please select a size before buying');
                  return;
                }
                navigate('/payment', {
                  state: { product, selectedSize, quantity },
                });
              }}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
