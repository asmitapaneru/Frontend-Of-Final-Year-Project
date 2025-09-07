import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, just simulate submission
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '500px', margin: 'auto' }}>
      <h2 style={{ color: '#a83257', marginBottom: '1.5rem', textAlign: 'center' }}>
        Contact Us
      </h2>

      {submitted && (
        <div style={{ 
          backgroundColor: '#d4a5ac', 
          color: '#fff', 
          padding: '1rem', 
          borderRadius: '8px', 
          marginBottom: '1rem', 
          textAlign: 'center' 
        }}>
          Thank you for reaching out! We will get back to you soon.
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{
            padding: '0.75rem',
            borderRadius: '6px',
            border: '1px solid #f0c4c8',
            fontSize: '1rem',
          }}
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{
            padding: '0.75rem',
            borderRadius: '6px',
            border: '1px solid #f0c4c8',
            fontSize: '1rem',
          }}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          style={{
            padding: '0.75rem',
            borderRadius: '6px',
            border: '1px solid #f0c4c8',
            fontSize: '1rem',
            resize: 'vertical',
          }}
        />

        <button
          type="submit"
          style={{
            backgroundColor: '#a83257',
            color: 'white',
            border: 'none',
            padding: '0.75rem',
            borderRadius: '6px',
            fontWeight: '700',
            cursor: 'pointer',
            fontSize: '1.1rem',
            transition: 'background-color 0.3s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = '#7b2240'}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = '#a83257'}
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
