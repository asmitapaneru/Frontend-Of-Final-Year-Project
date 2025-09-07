// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import Hero from '../components/Hero';
// import CategorySection from '../components/CategorySection';
// import ProductGrid from '../components/ProductGrid';
// import ProductSection from '../components/ProductSection';
// import NewsletterSection from '../components/NewsletterSection';
// import ProductCarousel from '../components/ProductCarousel';
// import SEO from '../components/SEO';
// import './Home.css';

// const Home = ({ onAddToCart }) => {
//   const [category, setCategory] = useState('');
//   const [color, setColor] = useState('');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [products, setProducts] = useState([]);

//   // Fetch products from Laravel backend
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get('http://127.0.0.1:8000/api/products'); 
//         setProducts(response.data); 
//         setLoading(false);
//       } catch (error) {
//         console.error('Error fetching products:', error);
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   // Apply filters
//   const filteredProducts = products.filter((product) => {
//     const matchCategory = category
//       ? product.category?.toLowerCase() === category.toLowerCase()
//       : true;
//     const matchColor = color
//       ? product.color?.toLowerCase() === color.toLowerCase()
//       : true;
//     const matchSearch = searchTerm
//       ? product.title?.toLowerCase().includes(searchTerm.toLowerCase())
//       : true;
//     return matchCategory && matchColor && matchSearch;
//   });

//   return (
//     <div className="home-page">
//       <SEO
//         title="Home"
//         description="Explore women's fashion in casual, traditional, and partywear styles."
//       />
//       <Hero />
//       <CategorySection />

//       {/* Filter bar */}
//       <div className="filter-bar">
//         <input
//           type="text"
//           placeholder="Search by product title..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="search-input"
//         />

//         <select onChange={(e) => setCategory(e.target.value)} value={category}>
//           <option value="">All Categories</option>
//           <option value="casual">Casual</option>
//           <option value="traditional">Traditional</option>
//           <option value="partywear">Partywear</option>
//         </select>

//         <select onChange={(e) => setColor(e.target.value)} value={color}>
//           <option value="">All Colors</option>
//           <option value="red">Red</option>
//           <option value="blue">Blue</option>
//           <option value="light green">Light Green</option>
//           <option value="yellow">Yellow</option>
//         </select>
//       </div>

//       {/* Product grid or skeleton loader */}
//       {loading ? (
//         <div className="skeleton-grid">
//           {[...Array(6)].map((_, i) => (
//             <div key={i} className="skeleton-box" />
//           ))}
//         </div>
//       ) : (
//         <ProductGrid products={filteredProducts} onAddToCart={onAddToCart} />
//       )}

//       <ProductCarousel />
//       <ProductSection />
//       <NewsletterSection />
//     </div>
//   );
// };

// export default Home;

// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import ProductGrid from '../components/ProductGrid';
import ProductSection from '../components/ProductSection';
import NewsletterSection from '../components/NewsletterSection';
import ProductCarousel from '../components/ProductCarousel';
import SEO from '../components/SEO';
import './Home.css';

const Home = ({ onAddToCart }) => {
  const [category, setCategory] = useState('');
  const [color, setColor] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  // ✅ Fetch products from Laravel backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://127.0.0.1:8000/api/products');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // ✅ Apply filters
  const filteredProducts = products.filter((product) => {
    const matchCategory = category
      ? product.category?.toLowerCase() === category.toLowerCase()
      : true;
    const matchColor = color
      ? product.color?.toLowerCase() === color.toLowerCase()
      : true;
    const matchSearch = searchTerm
      ? product.title?.toLowerCase().includes(searchTerm.toLowerCase())
      : true;
    return matchCategory && matchColor && matchSearch;
  });

  return (
    <div className="home-page">
      <SEO
        title="Home"
        description="Explore women's fashion in casual, traditional, and partywear styles."
      />
      <Hero />
      <CategorySection />

      {/* ✅ Filter bar */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search by product title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <select onChange={(e) => setCategory(e.target.value)} value={category}>
          <option value="">All Categories</option>
          <option value="casual">Casual</option>
          <option value="traditional">Traditional</option>
          <option value="partywear">Partywear</option>
        </select>

        <select onChange={(e) => setColor(e.target.value)} value={color}>
          <option value="">All Colors</option>
          <option value="red">Red</option>
          <option value="blue">Blue</option>
          <option value="light green">Light Green</option>
          <option value="yellow">Yellow</option>
        </select>
      </div>

      {/* ✅ Product grid or skeleton loader */}
      {loading ? (
        <div className="skeleton-grid">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton-box" />
          ))}
        </div>
      ) : (
        <ProductGrid products={filteredProducts} onAddToCart={onAddToCart} />
      )}

      <ProductCarousel />
      <ProductSection />
      <NewsletterSection />
    </div>
  );
};

export default Home;
