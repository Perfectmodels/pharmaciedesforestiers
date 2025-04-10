
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { ShoppingCart } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { NavigationMenu, NavigationMenuList } from "@/components/ui/navigation-menu";

// Import our new components
import DesktopNavItems from "./navigation/DesktopNavItems";
import MobileMenu from "./navigation/MobileMenu";
import UserAuth from "./navigation/UserAuth";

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
          <MobileMenu user={user} handleSignOut={handleSignOut} />
        ) : (
          <>
            <NavigationMenu>
              <NavigationMenuList>
                <DesktopNavItems />
              </NavigationMenuList>
            </NavigationMenu>
            
            <div className="flex items-center space-x-4">
              <Link to="/cart" className="text-gray-700 hover:text-primary">
                <ShoppingCart className="h-5 w-5" />
              </Link>
              <UserAuth user={user} handleSignOut={handleSignOut} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default NavBar;
