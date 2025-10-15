
import { ReactNode } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "./AppSidebar";
import Footer from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { user, logout } = useAuth();
  const handleSignOut = async () => logout();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
          <AppSidebar user={user as any} handleSignOut={handleSignOut} />
        <div className="flex-1">
          <div className="container mx-auto px-4 py-4">
            <SidebarTrigger className="mb-4" />
            <main className="flex-grow">
              {children}
            </main>
          </div>
          <Footer />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Layout;
