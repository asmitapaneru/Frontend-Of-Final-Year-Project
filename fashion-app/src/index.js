// // index.js
// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import App from './App';
// import { AuthProvider } from './context/AuthContext';
// import CartProvider from './context/CartContext';
// import { WishlistProvider } from './context/WishlistContext';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//       <AuthProvider>
//   <CartProvider>
//     <WishlistProvider>
//     <App />
//     </WishlistProvider>
//   </CartProvider>
//       </AuthProvider>

// );

// index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import CartProvider from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { AdminAuthProvider } from './context/AdminAuthContext'; // ✅ Import AdminAuthProvider

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <AdminAuthProvider> {/* ✅ Wrap around App */}
            <App />
          </AdminAuthProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  </React.StrictMode>
);
