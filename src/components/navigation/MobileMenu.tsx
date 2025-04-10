
import React from "react";
import { Link } from "react-router-dom";
import { Menu, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { User } from "@supabase/supabase-js";
import MobileNavItems from "./MobileNavItems";

interface MobileMenuProps {
  user: User | null;
  handleSignOut: () => Promise<void>;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ user, handleSignOut }) => {
  return (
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
            <MobileNavItems user={user} handleSignOut={handleSignOut} />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileMenu;
