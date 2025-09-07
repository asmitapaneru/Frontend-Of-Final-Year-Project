// src/components/CategorySection.js
import React from 'react';
import './CategorySection.css';
import casual from './Assets/Casual.png';
import traditional from './Assets/Traditional.jfif'
import partywear from './Assets/Party.png';

const categories = [
  {
    name: 'Casual Wear',
    image: casual,
  },
  {
    name: 'Traditional Wear',
    image: traditional,
  },
  {
    name: 'Partywear',
    image: partywear,
  },
];

function CategorySection() {
  return (
    <section className="category-section">
      <h2>Shop by Category</h2>
      <div className="category-grid">
        {categories.map((category, index) => (
          <div className="category-card" key={index}>
            <img src={category.image} alt={category.name} />
            <div className="category-name">{category.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CategorySection;
