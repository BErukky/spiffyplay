import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { user, logout } = useAuth();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="site-header">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-lg-2 col-5 order-1">
            <div className="site-branding">
              <Link to="/dashboard" title="SpiffyPlay">
                <img src="/assets/images/Logo-new.png" alt="Logo" />
              </Link>
            </div>
          </div>
          <div className="col-lg-3 col-2 order-2 order-lg-2">
            <div className={`header-search ${isSearchOpen ? 'search-active' : ''}`}>
              <button type="button" className="search-toggle mobile-search-trigger" onClick={toggleSearch}>
                 <i className={`fas ${isSearchOpen ? 'fa-times' : 'fa-search'}`}></i>
              </button>
              <form action="#">
                <input 
                    type="text" 
                    placeholder="Search..." 
                    onFocus={() => setIsSearchOpen(true)}
                />
                <button type="submit"><i className="fas fa-search"></i></button>
              </form>
            </div>
          </div>
          <div className="col-lg-7 col-5 order-3 order-lg-3">
            <div className="main-navigation">
              <button 
                className={`hamburger for-mob ${isMenuOpen ? 'toggled' : ''}`}
                onClick={toggleMenu}
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
              <div className={`header-menu ${isMenuOpen ? 'toggled' : ''}`}>
                <div className="menu-main-menu-container">
                  <ul>
                    <li><Link to="/dashboard" title="Home">Home</Link></li>
                    <li><Link to="/artists" title="Artists">Artists</Link></li>
                    <li><Link to="/albums" title="Albums">Albums</Link></li>
                    <li><Link to="/events" title="Events">Events</Link></li>

                    <li><Link to="/dashboard#songs" title="Songs">Songs</Link></li>
                    <li><Link to="/contact" title="Contact">Contact</Link></li>
                    <li className="user-menu">
                      <span className="user-name">Hi, {user?.name}</span>
                      <button onClick={handleLogout} className="logout-btn">Logout</button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;