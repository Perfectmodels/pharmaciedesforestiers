
import React from "react";
import { Link } from "react-router-dom";
import { User } from "@supabase/supabase-js";

interface MobileNavItemsProps {
  user: User | null;
  handleSignOut: () => Promise<void>;
}

const MobileNavItems: React.FC<MobileNavItemsProps> = ({ user, handleSignOut }) => {
  return (
    <div className="flex flex-col space-y-4 py-4">
      <Link to="/" className="px-3 py-2 text-base font-medium text-gray-700 hover:text-primary">
        Accueil
      </Link>
      
      <div className="px-3 py-2">
        <h3 className="text-base font-medium text-green-700">Pharmacie</h3>
        <ul className="mt-2 pl-4 space-y-2">
          <li>
            <Link to="/pharmacy" className="text-sm text-gray-600 hover:text-primary">
              Espace Pharmacie
            </Link>
          </li>
          <li>
            <Link to="/pharmacy/category/1" className="text-sm text-gray-600 hover:text-primary">
              Médicaments
            </Link>
          </li>
          <li>
            <Link to="/pharmacy/ordonnances" className="text-sm text-gray-600 hover:text-primary">
              Ordonnances
            </Link>
          </li>
        </ul>
      </div>
      
      <div className="px-3 py-2">
        <h3 className="text-base font-medium text-amber-600">Pharmashop</h3>
        <ul className="mt-2 pl-4 space-y-2">
          <li>
            <Link to="/pharmashop" className="text-sm text-gray-600 hover:text-primary">
              Espace Pharmashop
            </Link>
          </li>
          <li>
            <Link to="/pharmashop/category/1" className="text-sm text-gray-600 hover:text-primary">
              Cosmétiques
            </Link>
          </li>
          <li>
            <Link to="/pharmashop/nouveautes" className="text-sm text-gray-600 hover:text-primary">
              Nouveautés
            </Link>
          </li>
        </ul>
      </div>
      
      <Link to="/advice" className="px-3 py-2 text-base font-medium text-red-600 hover:text-red-700">
        Conseil de Pharmacien
      </Link>
      
      <Link to="/about" className="px-3 py-2 text-base font-medium text-gray-700 hover:text-primary">
        À Propos
      </Link>
      
      <Link to="/contact" className="px-3 py-2 text-base font-medium text-gray-700 hover:text-primary">
        Contact
      </Link>
      
      {user ? (
        <div className="px-3 py-2 flex flex-col space-y-2">
          <span className="text-sm font-medium text-gray-700">
            {user.email}
          </span>
          <button 
            onClick={handleSignOut}
            className="text-sm font-medium text-red-600 hover:text-red-700"
          >
            Déconnexion
          </button>
        </div>
      ) : (
        <Link to="/auth" className="px-3 py-2 text-base font-medium text-gray-700 hover:text-primary">
          Connexion
        </Link>
      )}
    </div>
  );
};

export default MobileNavItems;
