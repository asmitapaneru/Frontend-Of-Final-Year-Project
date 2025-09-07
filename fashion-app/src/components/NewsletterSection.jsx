// src/components/NewsletterSection.jsx
import React from 'react';
import './NewsletterSection.css';

const NewsletterSection = () => {
  return (
    <section className="newsletter-section">
      <h2>Get 10% Off Your First Order!</h2>
      <p>Subscribe to our newsletter and stay updated on the latest trends and offers.</p>
      <form className="newsletter-form">
        <input
          type="email"
          placeholder="Enter your email"
          required
        />
        <button type="submit">Subscribe</button>
      </form>
    </section>
  );
};

export default NewsletterSection;
