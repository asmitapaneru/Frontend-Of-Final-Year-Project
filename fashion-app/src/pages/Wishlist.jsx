import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return <h2 style={{ padding: '2rem' }}>Your wishlist is empty.</h2>;
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ color: '#a83257' }}>My Wishlist</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {wishlist.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
