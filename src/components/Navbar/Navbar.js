import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import logoImg from '../../img/logo.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const showMenu = () => {
    setIsMenuOpen(true);
  };

  const hideMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav>
      <div className="inner">
        <Link to="/">
          <img src={logoImg} alt="Logo" />
        </Link>
        <div 
          className="nav-links" 
          id="navLinks" 
          style={{ right: isMenuOpen ? '0' : '-240px' }}
        >
          <i className="fa fa-xmark" onClick={hideMenu}></i>
          <ul onClick={hideMenu}>
            <li><Link to="/">Index</Link></li>
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/all">Explore</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/videos">Videos</Link></li>
            <li><Link to="/artworks">ArtWorks</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <i className="fa fa-circle-ellipsis" onClick={showMenu}></i>
      </div>
    </nav>
  );
};

export default Navbar;
