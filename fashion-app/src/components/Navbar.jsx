import React, { useState } from 'react';
import './Navbar.css';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { cartItems } = useCart();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">Fashion App</div>

      <div className="hamburger" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <li><Link to="/" onClick={closeMenu}>Home</Link></li>
        <li><Link to="/casual" onClick={closeMenu}>Casual</Link></li>
        <li><Link to="/traditional" onClick={closeMenu}>Traditional</Link></li>
        <li><Link to="/partywear" onClick={closeMenu}>Partywear</Link></li>
        <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
        <li><Link to="/wishlist" onClick={closeMenu}>❤️ Wishlist</Link></li>
        <li>
          <Link to="/cart" className="cart-icon" onClick={closeMenu}>
            🛒{cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </Link>
        </li>
        {user ? (
          <li>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </li>
        ) : (
          <>
            <li><Link to="/login" onClick={closeMenu}>Login</Link></li>
            <li><Link to="/signup" onClick={closeMenu}>Signup</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
