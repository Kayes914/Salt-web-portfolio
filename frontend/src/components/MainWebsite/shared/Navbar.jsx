import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { isAuthenticated, getCurrentUserRole } from '../../../config/api';
import Logo from '../../../../public/logo.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const authenticated = isAuthenticated();
  const userRole = getCurrentUserRole();

  const navLinks = [
    { name: 'Home', path: '/', section: 'left' },
    { name: 'About Us', path: '/about', section: 'left' },
    { name: 'Our Products', path: '/products', section: 'left' },
    { name: 'News', path: '/news', section: 'right' },
    { name: 'Contact Us', path: '/contact', section: 'right' },
    { name: 'Language', path: '/language', section: 'right' }
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const renderNavLinks = (section) => {
    return navLinks
      .filter(link => link.section === section)
      .map((link) => (
        <li key={link.path} className="px-4 py-2 hover:bg-white/20 rounded">
          <Link 
            to={link.path} 
            className="text-white hover:text-gray-200 font-light tracking-wide text-sm uppercase"
          >
            {link.name}
          </Link>
        </li>
      ));
  };

  return (
    <nav className="bg-transparent absolute top-0 left-0 w-full z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-center space-x-4">
        {/* Left Navigation */}
        <ul className="hidden md:flex space-x-4">
          {renderNavLinks('left')}
        </ul>

        {/* Logo in the Middle */}
        <div className="text-2xl font-bold text-white mx-4">
          <Link to="/" className="font-semibold tracking-wider">
            <img src={Logo} alt="Your Brand Logo" className="h-[4.5rem] w-auto object-contain" />
          </Link>
        </div>

        {/* Right Navigation */}
        <ul className="hidden md:flex space-x-4">
          {renderNavLinks('right')}
        </ul>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden absolute left-4">
          <button 
            onClick={toggleMenu} 
            className="text-white hover:text-gray-200 font-light tracking-wide uppercase text-sm"
          >
            {isMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden fixed top-16 left-0 w-full bg-white/90 backdrop-blur-sm">
            <ul className="flex flex-col items-center">
              {navLinks.map((link) => (
                <li key={link.path} className="w-full text-center py-2 hover:bg-gray-100">
                  <Link 
                    to={link.path} 
                    className="text-gray-800 hover:text-blue-600 block w-full font-light tracking-wide uppercase text-sm"
                    onClick={toggleMenu}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
