// import React, { useState } from 'react';
// import './Login.css'; // Reuse the same CSS

// const Signup = () => {
//   const [form, setForm] = useState({
//     name: '',
//     email: '',
//     password: '',
//   });

//   const [errors, setErrors] = useState({});

//   const validate = () => {
//     const newErrors = {};
//     if (!form.name) newErrors.name = 'Name is required';
//     if (!form.email) newErrors.email = 'Email is required';
//     else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Invalid email';
//     if (!form.password) newErrors.password = 'Password is required';
//     else if (form.password.length < 6) newErrors.password = 'Min 6 characters';
//     return newErrors;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const validationErrors = validate();
//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       return;
//     }
//     alert('Signup successful (dummy)');
//     // Add signup logic here
//   };

//   return (
//     <div className="auth-container">
//       <form onSubmit={handleSubmit} className="auth-form">
//         <h2>Sign Up</h2>

//         <input
//           type="text"
//           placeholder="Full Name"
//           value={form.name}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//         />
//         {errors.name && <span className="error">{errors.name}</span>}

//         <input
//           type="email"
//           placeholder="Email"
//           value={form.email}
//           onChange={(e) => setForm({ ...form, email: e.target.value })}
//         />
//         {errors.email && <span className="error">{errors.email}</span>}

//         <input
//           type="password"
//           placeholder="Password"
//           value={form.password}
//           onChange={(e) => setForm({ ...form, password: e.target.value })}
//         />
//         {errors.password && <span className="error">{errors.password}</span>}

//         <button type="submit">Sign Up</button>
//       </form>
//     </div>
//   );
// };

// export default Signup;

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Signup = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSignup = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Enter a valid email');
    } else {
      login(email);
      navigate('/');
    }
  };

  return (
    <div className="auth-form-container">
      <h2>Signup</h2>
      <form onSubmit={handleSignup}>
        <input type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} required />
        {error && <p className="error-msg">{error}</p>}
        <button type="submit">Signup</button>
      </form>
    </div>
  );
};

export default Signup;
