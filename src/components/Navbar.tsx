
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-2">
        {/* Top bar with contact info */}
        <div className="flex justify-end py-2 text-sm text-pharmacy-dark">
          <div className="flex items-center">
            <Phone size={16} className="mr-1 text-pharmacy-green" />
            <span>+241 71 12 34 56</span>
          </div>
        </div>

        <nav className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-playfair font-bold text-pharmacy-green">
              Pharmacie des Forestier
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link 
              to="/" 
              className={`font-medium ${isActive('/') ? 'text-pharmacy-green border-b-2 border-pharmacy-green' : 'text-pharmacy-dark hover:text-pharmacy-light-green'}`}
            >
              Accueil
            </Link>
            <Link 
              to="/pharmacy" 
              className={`font-medium ${isActive('/pharmacy') ? 'text-pharmacy-green border-b-2 border-pharmacy-green' : 'text-pharmacy-dark hover:text-pharmacy-light-green'}`}
            >
              Pharmacie
            </Link>
            <Link 
              to="/pharmshop" 
              className={`font-medium ${isActive('/pharmshop') ? 'text-pharmacy-green border-b-2 border-pharmacy-green' : 'text-pharmacy-dark hover:text-pharmacy-light-green'}`}
            >
              Pharmshop
            </Link>
            <Link 
              to="/about" 
              className={`font-medium ${isActive('/about') ? 'text-pharmacy-green border-b-2 border-pharmacy-green' : 'text-pharmacy-dark hover:text-pharmacy-light-green'}`}
            >
              À Propos
            </Link>
            <Link 
              to="/contact" 
              className={`font-medium ${isActive('/contact') ? 'text-pharmacy-green border-b-2 border-pharmacy-green' : 'text-pharmacy-dark hover:text-pharmacy-light-green'}`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={toggleMenu}
              className="text-pharmacy-dark hover:text-pharmacy-green"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            <div className="flex flex-col space-y-4">
              <Link 
                to="/" 
                onClick={closeMenu}
                className={`font-medium p-2 ${isActive('/') ? 'bg-pharmacy-light-green/10 text-pharmacy-green' : 'text-pharmacy-dark hover:bg-pharmacy-light-green/10 hover:text-pharmacy-green'} rounded-md`}
              >
                Accueil
              </Link>
              <Link 
                to="/pharmacy" 
                onClick={closeMenu}
                className={`font-medium p-2 ${isActive('/pharmacy') ? 'bg-pharmacy-light-green/10 text-pharmacy-green' : 'text-pharmacy-dark hover:bg-pharmacy-light-green/10 hover:text-pharmacy-green'} rounded-md`}
              >
                Pharmacie
              </Link>
              <Link 
                to="/pharmshop" 
                onClick={closeMenu}
                className={`font-medium p-2 ${isActive('/pharmshop') ? 'bg-pharmacy-light-green/10 text-pharmacy-green' : 'text-pharmacy-dark hover:bg-pharmacy-light-green/10 hover:text-pharmacy-green'} rounded-md`}
              >
                Pharmshop
              </Link>
              <Link 
                to="/about" 
                onClick={closeMenu}
                className={`font-medium p-2 ${isActive('/about') ? 'bg-pharmacy-light-green/10 text-pharmacy-green' : 'text-pharmacy-dark hover:bg-pharmacy-light-green/10 hover:text-pharmacy-green'} rounded-md`}
              >
                À Propos
              </Link>
              <Link 
                to="/contact" 
                onClick={closeMenu}
                className={`font-medium p-2 ${isActive('/contact') ? 'bg-pharmacy-light-green/10 text-pharmacy-green' : 'text-pharmacy-dark hover:bg-pharmacy-light-green/10 hover:text-pharmacy-green'} rounded-md`}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
