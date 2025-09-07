// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import './App.css';

// import Navbar from './components/Navbar';
// import Footer from './components/Footer';

// import Home from './pages/Home';
// import Login from './pages/Login';
// import Signup from './pages/Signup';
// import Casual from './pages/Casual';
// import Traditional from './pages/Traditional';
// import Partywear from './pages/Partywear';
// import Contact from './pages/Contact';
// import Cart from './pages/Cart';
// import ProductDetail from './pages/ProductDetail';
// import Wishlist from './pages/Wishlist'; // import this at the top
// // Import slick-carousel CSS globally
// import "slick-carousel/slick/slick.css"; 
// import "slick-carousel/slick/slick-theme.css";
// import Payment from './pages/Payment.jsx';
// import OrderSummary from './pages/OrderSummary.jsx';
// import AdminLogin from './pages/AdminLogin';
// import AdminDashboard from './pages/AdminDashboard';
// import AdminRoute from './routes/AdminRoute';

// const App = () => {
//   return (
//     <Router>
//       <div className="App">
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/casual" element={<Casual />} />
//           <Route path="/traditional" element={<Traditional />} />
//           <Route path="/partywear" element={<Partywear />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/cart" element={<Cart />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
//           <Route path="/product/:id" element={<ProductDetail />} />
//           <Route path="/wishlist" element={<Wishlist />} />
//           <Route path="/payment" element={<Payment />} />
//           <Route path="/payment" element={<OrderSummary />} />
//           <Route path="/admin/login" element={<AdminLogin />} />
//           <Route path="/admin/dashboard"element={
//           <AdminRoute>
//           <AdminDashboard />
//           </AdminRoute>
//         }
//      />
//         </Routes>
//         <ToastContainer position="top-center" autoClose={3000} />
//         <Footer />
//       </div>
//     </Router>
//   );
// };

// export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Casual from './pages/Casual';
import Traditional from './pages/Traditional';
import Partywear from './pages/Partywear';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import ProductDetail from './pages/ProductDetail';
import Wishlist from './pages/Wishlist';
import Payment from './pages/Payment';
import OrderSummary from './pages/OrderSummary';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminRoute from './routes/AdminRoute';

// Import slick-carousel CSS globally
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const App = () => {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/casual" element={<Casual />} />
          <Route path="/traditional" element={<Traditional />} />
          <Route path="/partywear" element={<Partywear />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/order-summary" element={<OrderSummary />} />
          <Route
            path="/admin/login"
            element={<AdminLogin />}
          />
          <Route
            path="/admin/dashboard"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
        </Routes>
        <ToastContainer position="top-center" autoClose={3000} />
        <Footer />
      </div>
    </Router>
  );
};

export default App;
