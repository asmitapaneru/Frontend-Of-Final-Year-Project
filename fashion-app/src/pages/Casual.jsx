// import React from 'react';
// import ProductCard from '../components/ProductCard.jsx';
// import productsData from '../data/products.js';

// const Casual = () => {
//   const casualProducts = productsData.filter(p => p.category === 'casual');

//   return (
//     <div style={{ padding: '2rem' }}>
//       <h2 style={{ color: '#a83257' }}>Casual Wear Collection</h2>
//       <div style={{ display: 'flex', flexWrap: 'wrap' }}>
//         {casualProducts.map(product => (
//           <ProductCard key={product.id} product={product} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Casual;

import React from 'react';
import ProductCard from '../components/ProductCard.jsx';
import productsData from '../data/products.js';
import SEO from '../components/SEO';

const Casual = () => {
  const casualProducts = productsData.filter(p => p.category === 'casual');

  return (
    <div style={{ padding: '2rem' }}>
      <SEO title="Casual Wear" description="Shop trendy and comfortable casual wear for women." />
      <h2 style={{ color: '#a83257' }}>Casual Wear Collection</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {casualProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Casual;
