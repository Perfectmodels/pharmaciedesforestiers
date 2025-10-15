import React from "react";
import { Link } from "react-router-dom";
import type { ApiUser } from "@/lib/api";
import {
  Home,
  Pill,
  ShoppingBag,
  MessageCircle,
  Info,
  Phone,
  ShoppingCart,
  FileText,
  User as UserIcon,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";

interface AppSidebarProps {
  user: ApiUser | null;
  handleSignOut: () => Promise<void>;
}

const AppSidebar = ({ user, handleSignOut }: AppSidebarProps) => {
  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="https://scontent.flbv4-1.fna.fbcdn.net/v/t39.30808-6/333989805_933322024336452_1558849569655182083_n.png?_nc_cat=104&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=GtCiCUwPMIkQ7kNvwGo-GTL&_nc_oc=Admkz39GHP2bRhVM9WTO_v20ZDEH1LZynDMb1ue2Sno-GcQZFa_UzKIUsIzOKLcZ4yQ&_nc_zt=23&_nc_ht=scontent.flbv4-1.fna&_nc_gid=v36Lvucx4ReHqpGQAskHgw&oh=00_AfGn-5nnXYb1rTeKYFy3IzP978a7trVduzw6J50-otzpUQ&oe=67FDE507"
            alt="Logo"
            className="h-10 w-10 object-contain rounded-full"
          />
          <span className="text-lg font-semibold">Clinique des Anges</span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/">
                    <Home className="w-5 h-5" />
                    <span>Accueil</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/pharmacy">
                    <Pill className="w-5 h-5" />
                    <span>Pharmacie</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/pharmacy/ordonnances">
                    <FileText className="w-5 h-5" />
                    <span>Ordonnances</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/pharmashop">
                    <ShoppingBag className="w-5 h-5" />
                    <span>Pharmashop</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/advice">
                    <MessageCircle className="w-5 h-5" />
                    <span>Conseil de Pharmacien</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/dashboard">
                    <Home className="w-5 h-5" />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/patients">
                    <UserIcon className="w-5 h-5" />
                    <span>Patients</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/appointments">
                    <FileText className="w-5 h-5" />
                    <span>RDV</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/invoices">
                    <FileText className="w-5 h-5" />
                    <span>Facturation</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/stocks">
                    <Pill className="w-5 h-5" />
                    <span>Stocks</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Autres</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/about">
                    <Info className="w-5 h-5" />
                    <span>À Propos</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/contact">
                    <Phone className="w-5 h-5" />
                    <span>Contact</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/cart">
                    <ShoppingCart className="w-5 h-5" />
                    <span>Panier</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {user ? (
                <>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <UserIcon className="w-5 h-5" />
                      <span>{user.email}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton onClick={handleSignOut} className="text-red-600 hover:text-red-700">
                      <span>Déconnexion</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </>
              ) : (
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link to="/auth">
                      <UserIcon className="w-5 h-5" />
                      <span>Connexion</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};

export default AppSidebar;
