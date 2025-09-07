// import React from 'react';
// import ProductCard from '../components/ProductCard.jsx';
// import productsData from '../data/products.js';

// const Traditional = () => {
//   const traditionalProducts = productsData.filter(p => p.category === 'traditional');

//   return (
//     <div style={{ padding: '2rem' }}>
//       <h2 style={{ color: '#a83257' }}>Traditional Wear Collection</h2>
//       <div style={{ display: 'flex', flexWrap: 'wrap' }}>
//         {traditionalProducts.map(product => (
//           <ProductCard key={product.id} product={product} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Traditional;

// src/pages/Traditional.jsx
import React from 'react';
import ProductCard from '../components/ProductCard.jsx';
import productsData from '../data/products.js';
import SEO from '../components/SEO';

const Traditional = () => {
  const traditionalProducts = productsData.filter(p => p.category === 'traditional');

  return (
    <div style={{ padding: '2rem' }}>
      <SEO title="Traditional Wear" description="Elegant traditional wear for every occasion." />
      <h2 style={{ color: '#a83257' }}>Traditional Wear Collection</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {traditionalProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Traditional;
