// import React from 'react';
// import ProductCard from '../components/ProductCard.jsx';
// import productsData from '../data/products.js';

// const Partywear = () => {
//   const partywearProducts = productsData.filter(p => p.category === 'partywear');

//   return (
//     <div style={{ padding: '2rem' }}>
//       <h2 style={{ color: '#a83257' }}>Partywear Collection</h2>
//       <div style={{ display: 'flex', flexWrap: 'wrap' }}>
//         {partywearProducts.map(product => (
//           <ProductCard key={product.id} product={product} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Partywear;

import React from 'react';
import ProductCard from '../components/ProductCard.jsx';
import productsData from '../data/products.js';
import SEO from '../components/SEO';

const Partywear = () => {
  const partywearProducts = productsData.filter(p => p.category === 'partywear');

  return (
    <div style={{ padding: '2rem' }}>
      <SEO title="Partywear" description="Discover glamorous partywear dresses and outfits." />
      <h2 style={{ color: '#a83257' }}>Partywear Collection</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {partywearProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Partywear;
