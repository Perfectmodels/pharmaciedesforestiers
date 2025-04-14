
import React from "react";
import { Link } from "react-router-dom";
import { 
  NavigationMenuItem, 
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink 
} from "@/components/ui/navigation-menu";
import NavigationListItem from "./NavigationListItem";

const DesktopNavItems: React.FC = () => {
  return (
    <>
      <NavigationMenuItem>
        <Link to="/" className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary">
          Accueil
        </Link>
      </NavigationMenuItem>
      
      <NavigationMenuItem>
        <NavigationMenuTrigger className="text-green-700 hover:text-green-800">Pharmacie</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-2">
            <li className="row-span-3">
              <NavigationMenuLink asChild>
                <Link
                  className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-green-600/50 to-green-700 p-6 no-underline outline-none focus:shadow-md"
                  to="/pharmacy"
                >
                  <div className="mb-2 mt-4 text-lg font-medium text-white">
                    Espace Pharmacie
                  </div>
                  <p className="text-sm leading-tight text-white/90">
                    Tous vos médicaments et produits de santé
                  </p>
                </Link>
              </NavigationMenuLink>
            </li>
            <NavigationListItem href="/pharmacy/category/1" title="Médicaments">
              Médicaments et produits de santé
            </NavigationListItem>
            <NavigationListItem href="/pharmacy/ordonnances" title="Ordonnances">
              Traitement, suivi et renouvellement d'ordonnances
            </NavigationListItem>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      
      <NavigationMenuItem>
        <NavigationMenuTrigger className="text-amber-600 hover:text-amber-700">Pharmashop</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-2">
            <li className="row-span-3">
              <NavigationMenuLink asChild>
                <Link
                  className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-amber-500/50 to-amber-600 p-6 no-underline outline-none focus:shadow-md"
                  to="/pharmashop"
                >
                  <div className="mb-2 mt-4 text-lg font-medium text-white">
                    Espace Pharmashop
                  </div>
                  <p className="text-sm leading-tight text-white/90">
                    Découvrez notre gamme de produits cosmétiques et de beauté
                  </p>
                </Link>
              </NavigationMenuLink>
            </li>
            <NavigationListItem href="/pharmashop/category/1" title="Cosmétiques">
              Produits de beauté et soins personnels
            </NavigationListItem>
            <NavigationListItem href="/pharmashop/nouveautes" title="Nouveautés">
              Découvrez nos dernières nouveautés
            </NavigationListItem>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      
      <NavigationMenuItem>
        <Link to="/advice" className="px-3 py-2 text-sm font-medium text-red-600 hover:text-red-700">
          Conseil de Pharmacien
        </Link>
      </NavigationMenuItem>
      
      <NavigationMenuItem>
        <Link to="/about" className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary">
          À Propos
        </Link>
      </NavigationMenuItem>
      
      <NavigationMenuItem>
        <Link to="/contact" className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary">
          Contact
        </Link>
      </NavigationMenuItem>
    </>
  );
};

export default DesktopNavItems;
