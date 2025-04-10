
import React from "react"; // Importation explicite de React
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AdvicePage from "./pages/AdvicePage";
import AuthPage from "./pages/AuthPage";
import PharmacyPage from "./pages/PharmacyPage";
import PharmashopPage from "./pages/PharmashopPage";
import PharmacySearchPage from "./pages/PharmacySearchPage";
import PharmashopSearchPage from "./pages/PharmashopSearchPage";

// Create a new QueryClient instance with proper configuration
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => (
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/advice" element={<AdvicePage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/pharmacy" element={<PharmacyPage />} />
            <Route path="/pharmacy/category/:id" element={<PharmacyPage />} />
            <Route path="/pharmacy/search" element={<PharmacySearchPage />} />
            <Route path="/pharmashop" element={<PharmashopPage />} />
            <Route path="/pharmashop/category/:id" element={<PharmashopPage />} />
            <Route path="/pharmashop/search" element={<PharmashopSearchPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </TooltipProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);

export default App;
