import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">Moodify</Link>
        <ul className="navbar-menu">
          <li><a href="#moods" className="nav-link">Moods</a></li>
          <li><a href="#journal" className="nav-link">Journal</a></li>
          <li><a href="#about" className="nav-link">About</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
