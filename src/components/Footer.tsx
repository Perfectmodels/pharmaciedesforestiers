
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Mail, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-pharmacy-dark-green text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Us */}
          <div>
            <h3 className="text-xl font-bold mb-4">Pharmacie des Forestier</h3>
            <p className="mb-4 text-sm leading-relaxed">
              Votre pharmacie de confiance à Libreville. Nous offrons des services pharmaceutiques 
              de qualité et des produits cosmétiques exclusifs dans notre espace Pharmshop.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="https://facebook.com" className="hover:text-pharmacy-light-blue transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" className="hover:text-pharmacy-light-blue transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Liens Rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-pharmacy-light-blue transition-colors">Accueil</Link>
              </li>
              <li>
                <Link to="/pharmshop" className="hover:text-pharmacy-light-blue transition-colors">Pharmshop</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-pharmacy-light-blue transition-colors">À Propos</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-pharmacy-light-blue transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={18} className="mr-2 mt-1 flex-shrink-0" />
                <span>Avenue des Forestiers, Libreville, Gabon</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-2 flex-shrink-0" />
                <span>+241 71 12 34 56</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-2 flex-shrink-0" />
                <span>contact@pharmacieforestier.ga</span>
              </li>
              <li className="flex items-start">
                <Clock size={18} className="mr-2 mt-1 flex-shrink-0" />
                <div>
                  <p>Lun - Ven: 8h00 - 20h00</p>
                  <p>Sam: 9h00 - 19h00</p>
                  <p>Dim: 10h00 - 16h00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Pharmacie des Forestier. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
