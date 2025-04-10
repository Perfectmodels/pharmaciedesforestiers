
import { Link } from "react-router-dom";
import { 
  NavigationMenu, 
  NavigationMenuContent, 
  NavigationMenuItem, 
  NavigationMenuLink, 
  NavigationMenuList, 
  NavigationMenuTrigger 
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import React, { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { Home, Menu, X, ShoppingCart, User as UserIcon } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const NavBar: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    // Récupérer la session utilisateur au chargement
    const getSession = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user || null);
    };
    
    getSession();
    
    // S'abonner aux changements d'état d'authentification
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user || null);
      }
    );
    
    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const NavigationItems = () => (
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
            <ListItem href="/pharmacy/category/1" title="Médicaments">
              Médicaments et produits de santé
            </ListItem>
            <ListItem href="/pharmacy/ordonnances" title="Ordonnances">
              Renouvellement et suivi d'ordonnances
            </ListItem>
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
            <ListItem href="/pharmashop/category/1" title="Cosmétiques">
              Produits de beauté et soins personnels
            </ListItem>
            <ListItem href="/pharmashop/nouveautes" title="Nouveautés">
              Découvrez nos dernières nouveautés
            </ListItem>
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

  const MobileNavItems = () => (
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

  return (
    <div className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link 
          to="/" 
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          aria-label="Accueil"
        >
          <img 
            src="https://scontent.flbv4-1.fna.fbcdn.net/v/t39.30808-6/333989805_933322024336452_1558849569655182083_n.png?_nc_cat=104&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=GtCiCUwPMIkQ7kNvwGo-GTL&_nc_oc=Admkz39GHP2bRhVM9WTO_v20ZDEH1LZynDMb1ue2Sno-GcQZFa_UzKIUsIzOKLcZ4yQ&_nc_zt=23&_nc_ht=scontent.flbv4-1.fna&_nc_gid=v36Lvucx4ReHqpGQAskHgw&oh=00_AfGn-5nnXYb1rTeKYFy3IzP978a7trVduzw6J50-otzpUQ&oe=67FDE507" 
            alt="Logo" 
            className="h-10 w-10 object-contain rounded-full"
          />
        </Link>
        
        {isMobile ? (
          <div className="flex items-center">
            <Link to="/cart" className="mr-2">
              <ShoppingCart className="h-6 w-6 text-gray-700" />
            </Link>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-gray-700">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col h-full">
                  <div className="py-4 border-b">
                    <div className="flex items-center justify-center">
                      <img 
                        src="https://scontent.flbv4-1.fna.fbcdn.net/v/t39.30808-6/333989805_933322024336452_1558849569655182083_n.png?_nc_cat=104&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=GtCiCUwPMIkQ7kNvwGo-GTL&_nc_oc=Admkz39GHP2bRhVM9WTO_v20ZDEH1LZynDMb1ue2Sno-GcQZFa_UzKIUsIzOKLcZ4yQ&_nc_zt=23&_nc_ht=scontent.flbv4-1.fna&_nc_gid=v36Lvucx4ReHqpGQAskHgw&oh=00_AfGn-5nnXYb1rTeKYFy3IzP978a7trVduzw6J50-otzpUQ&oe=67FDE507" 
                        alt="Logo" 
                        className="h-12 w-12 object-contain rounded-full"
                      />
                    </div>
                  </div>
                  <MobileNavItems />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        ) : (
          <>
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationItems />
              </NavigationMenuList>
            </NavigationMenu>
            
            <div className="flex items-center space-x-4">
              <Link to="/cart" className="text-gray-700 hover:text-primary">
                <ShoppingCart className="h-5 w-5" />
              </Link>
              {user ? (
                <div className="flex items-center space-x-4">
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
                <Link to="/auth" className="flex items-center text-sm font-medium text-gray-700 hover:text-primary">
                  <UserIcon className="h-5 w-5 mr-1" />
                  <span>Connexion</span>
                </Link>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

export default NavBar;
