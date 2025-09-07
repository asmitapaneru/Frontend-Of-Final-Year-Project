// // import React, { useState } from 'react';
// // import './Login.css';

// // const Login = () => {
// //   const [email, setEmail] = useState('');
// //   const [password, setPassword] = useState('');
// //   const [errors, setErrors] = useState({});

// //   const validate = () => {
// //     const newErrors = {};
// //     if (!email) newErrors.email = 'Email is required';
// //     else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Invalid email';

// //     if (!password) newErrors.password = 'Password is required';
// //     else if (password.length < 6) newErrors.password = 'Min 6 characters';

// //     return newErrors;
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     const validationErrors = validate();
// //     if (Object.keys(validationErrors).length > 0) {
// //       setErrors(validationErrors);
// //       return;
// //     }
// //     alert('Logged in successfully (dummy)');
// //     // Add logic to send data to backend later
// //   };

// //   return (
// //     <div className="auth-container">
// //       <form onSubmit={handleSubmit} className="auth-form">
// //         <h2>Login</h2>

// //         <input
// //           type="email"
// //           placeholder="Email"
// //           value={email}
// //           onChange={(e) => setEmail(e.target.value)}
// //         />
// //         {errors.email && <span className="error">{errors.email}</span>}

// //         <input
// //           type="password"
// //           placeholder="Password"
// //           value={password}
// //           onChange={(e) => setPassword(e.target.value)}
// //         />
// //         {errors.password && <span className="error">{errors.password}</span>}

// //         <button type="submit">Login</button>
// //       </form>
// //     </div>
// //   );
// // };

// // export default Login;

// import React, { useState } from 'react';
// import { useAuth } from '../context/AuthContext';
// import { useNavigate } from 'react-router-dom';
// import './Login.css';

// const Login = () => {
//   const { login } = useAuth();
//   const navigate = useNavigate();
//   const [email, setEmail] = useState('');
//   const [error, setError] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!email.includes('@')) {
//       setError('Enter a valid email');
//     } else {
//       login(email);
//       navigate('/');
//     }
//   };

//   return (
//     <div className="auth-form-container">
//       <h2>Login</h2>
//       <form onSubmit={handleSubmit}>
//         <input type="email" placeholder="Email" value={email}
//           onChange={(e) => setEmail(e.target.value)} required />
//         {error && <p className="error-msg">{error}</p>}
//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Login.css';
import { toast } from 'react-toastify';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Enter a valid email');
    } else {
      login(email);
      toast.success(`Welcome, ${email.split('@')[0]}!`);
      navigate('/');
    }
  };

  return (
    <div className="auth-form-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        {error && <p className="error-msg">{error}</p>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;

