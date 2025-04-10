
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-100 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Pharmacie des Forestiers</h3>
            <p className="text-sm text-gray-600">
              Votre partenaire de confiance pour tous vos besoins en santé et beauté à Libreville.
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
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Catégories</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/categories/pharmacy" className="text-sm text-gray-600 hover:text-primary">
                  Médicaments
                </Link>
              </li>
              <li>
                <Link to="/categories/cosmetics" className="text-sm text-gray-600 hover:text-primary">
                  Cosmétiques
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <address className="not-italic text-sm text-gray-600">
              <p>Galerie mbolo, Libreville</p>
              <p>Gabon</p>
              <p className="mt-2">Email: contact@pharmaciedesforestiers.ga</p>
              <p>Tél: +241 XX XX XX XX</p>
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
