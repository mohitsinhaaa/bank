import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ onLoginClick }) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <span className="logo-icon">🏦</span>
          <h2>SecureBank</h2>
        </div>
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/About" className="nav-link">About</Link>
          <Link to="/Services" className="nav-link">Services</Link>
          <Link to="/Loans" className="nav-link">Loans</Link>
          <div className="dropdown">
            <button className="dropbtn">Accounts ▾</button>
            <div className="dropdown-content">
              <Link to="/Account">My Account</Link>
              <Link to="/Account">Open Account</Link>
              <Link to="/Account">Accounts Types</Link>
            </div>
          </div>
          <Link to="/Contact" className="nav-link">Contact</Link>
          {/* <Link to="/Login" className="login-btn">Login</Link> */}
          <div className="nav-buttons">
        <button className="login-btn" onClick={onLoginClick}>
          <i className="icon-user"></i> Login
        </button>
        {/* ... other buttons ... */}
      </div>
        </div>
        <div className="mobile-menu-btn">☰</div>
      </div>
    </nav>
  );
};

export default Navbar;