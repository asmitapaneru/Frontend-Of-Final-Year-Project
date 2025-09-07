// // src/components/ProductSection.jsx
// import React from 'react';
// import './ProductSection.css';

// import pic4 from './Assets/pic4.jpg';
// import kurti1 from './Assets/kurti1.jfif';
// import gown1 from './Assets/gown1.jfif';

// const products = [
//   { name: 'Strip linen shirt', image: pic4, price: 'Rs. 1,200' },
//   { name: 'Traditional Kurti', image: kurti1, price: 'Rs. 1,800' },
//   { name: 'Party Gown', image: gown1, price: 'Rs. 6,500' },
// ];

// const ProductSection = () => {
//   return (
//     <section className="product-section">
//       <h2>Featured Products</h2>
//       <div className="product-grid">
//         {products.map((product, index) => (
//           <div className="product-card" key={index}>
//             <img src={product.image} alt={product.name} />
//             <div className="product-info">
//               <h3>{product.name}</h3>
//               <p>{product.price}</p>
//               <button className="product-btn">View Details</button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default ProductSection;

// src/components/ProductSection.jsx
import React from 'react';
import './ProductSection.css';
import { Link } from 'react-router-dom';

// Images
import pic4 from './Assets/pic4.jpg';
import kurti1 from './Assets/kurti1.jfif';
import gown1 from './Assets/gown1.jfif';

const products = [
  { id: 1, name: 'Strip linen shirt', image: pic4, price: 1200 },
  { id: 2, name: 'Traditional Kurti', image: kurti1, price: 1800 },
  { id: 3, name: 'Party Gown', image: gown1, price: 6500 },
];

const ProductSection = () => {
  return (
    <section className="product-section">
      <h2>Featured Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>Rs. {product.price}</p>

              {/* Link to Product Details page */}
              <Link to={`/product/${product.id}`} state={{ product }}>
                <button className="product-btn">View Details</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductSection;
