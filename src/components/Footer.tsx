
import { Link } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";

const Footer = () => {
  const isMobile = useIsMobile();

  return (
    <footer className="bg-gray-100 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Pharmacie des Forestiers</h3>
            <p className="text-sm text-gray-600">
              Une Demande, Une Solution
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-gray-600 hover:text-primary">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-sm text-gray-600 hover:text-primary">
                  Produits
                </Link>
              </li>
              <li>
                <Link to="/advice" className="text-sm text-gray-600 hover:text-primary">
                  Conseil de Pharmacien
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-gray-600 hover:text-primary">
                  À Propos
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-sm text-gray-600 hover:text-primary">
                  Panier
                </Link>
              </li>
            </ul>
          </div>
          
          {!isMobile && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Catégories</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/pharmacy" className="text-sm text-gray-600 hover:text-primary">
                    Médicaments
                  </Link>
                </li>
                <li>
                  <Link to="/pharmashop" className="text-sm text-gray-600 hover:text-primary">
                    Cosmétiques
                  </Link>
                </li>
              </ul>
            </div>
          )}
          
          <div className={isMobile ? "col-span-1" : ""}>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <address className="not-italic text-sm text-gray-600">
              <p>B.P. 2 Galerie Marchande Mbolo</p>
              <p>Libreville, Gabon</p>
              <p className="mt-2">Tél: 011 72 23 52</p>
              <p>WhatsApp: 065 66 71 71 / 065 99 59 93</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} Pharmacie des Forestiers. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
