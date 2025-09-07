// // src/pages/AdminDashboard.jsx
// import React from 'react';
// import { useAdminAuth } from '../context/AdminAuthContext';
// import { useNavigate } from 'react-router-dom';

// const AdminDashboard = () => {
//   const { adminLogout } = useAdminAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     adminLogout();
//     navigate('/');
//   };

//   return (
//     <div style={{ padding: '2rem' }}>
//       <h2>Admin Dashboard</h2>
//       <p>Welcome, Admin!</p>
//       <button onClick={handleLogout}>Logout</button>
//     </div>
//   );
// };

// export default AdminDashboard;

import React, { useState } from 'react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { adminLogout } = useAdminAuth();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: '',
    price: '',
    image: '',
    category: 'Casual',
  });

  const handleLogout = () => {
    adminLogout();
    navigate('/');
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const newProduct = {
      ...form,
      id: Date.now(),
      price: parseFloat(form.price),
    };
    setProducts([...products, newProduct]);
    setForm({ name: '', price: '', image: '', category: 'Casual' });
  };

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleEdit = (id) => {
    const toEdit = products.find((p) => p.id === id);
    setForm(toEdit);
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h2>Admin Dashboard</h2>
        <button className="logout-button" onClick={handleLogout}>Logout</button>
      </div>

      <p>Welcome, Admin! Use the form below to manage your products.</p>

      <form className="admin-form" onSubmit={handleAdd}>
        <input name="name" placeholder="Product Name" value={form.name} onChange={handleChange} required />
        <input name="price" placeholder="Price" type="number" value={form.price} onChange={handleChange} required />
        <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} required />
        <select name="category" value={form.category} onChange={handleChange}>
          <option>Casual</option>
          <option>Traditional</option>
          <option>Partywear</option>
        </select>
        <button type="submit">Save Product</button>
      </form>

      <div className="admin-products">
        {products.map((p) => (
          <div key={p.id} className="admin-product-card">
            <img src={p.image} alt={p.name} />
            <h4>{p.name}</h4>
            <p>Rs. {p.price}</p>
            <p>Category: {p.category}</p>
            <button onClick={() => handleEdit(p.id)}>Edit</button>
            <button onClick={() => handleDelete(p.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
