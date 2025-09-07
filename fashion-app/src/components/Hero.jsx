

// src/components/Hero.jsx
import React from 'react';
import './Hero.css';
import pic1 from './Assets/pic1.png';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero-container">
      <div className="hero-text">
        <h1>Style That Speaks</h1>
        <p>Trendy • Traditional • Timeless</p>
        {/* <a href="#" className="hero-btn">Shop Now</a> */}
        <Link to="/casual" className="hero-btn">Shop Now</Link> 
      </div>
      <div className="hero-image">
        <img src={pic1} alt="Fashion Banner" />
      </div>
    </section>
  );
};

export default Hero;
