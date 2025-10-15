
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Index from "@/pages/Index";
import AuthPage from "@/pages/AuthPage";
import DashboardPage from "@/pages/DashboardPage";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import AdvicePage from "@/pages/AdvicePage";
import NotFound from "@/pages/NotFound";
import PatientsPage from "@/pages/PatientsPage";
import AppointmentsPage from "@/pages/AppointmentsPage";
import InvoicesPage from "@/pages/InvoicesPage";
import StocksPage from "@/pages/StocksPage";
import PharmacyPage from "@/pages/PharmacyPage";
import PharmashopPage from "@/pages/PharmashopPage";
import PharmacySearchPage from "@/pages/PharmacySearchPage";
import PharmashopSearchPage from "@/pages/PharmashopSearchPage";
import PharmacyCategoryPage from "@/pages/PharmacyCategoryPage";
import PharmashopCategoryPage from "@/pages/PharmashopCategoryPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import { CartProvider } from "@/contexts/CartContext";
import CartPage from "@/pages/CartPage";
import CheckoutPage from "@/pages/CheckoutPage";
import PrescriptionPage from "@/pages/PrescriptionPage";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <CartProvider>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/advice" element={<AdvicePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/pharmacy" element={<PharmacyPage />} />
          <Route path="/pharmacy/search" element={<PharmacySearchPage />} />
          <Route path="/pharmacy/category/:categoryId" element={<PharmacyCategoryPage />} />
          <Route path="/pharmacy/ordonnances" element={<PrescriptionPage />} />
          <Route path="/pharmashop" element={<PharmashopPage />} />
          <Route path="/pharmashop/search" element={<PharmashopSearchPage />} />
          <Route path="/pharmashop/category/:categoryId" element={<PharmashopCategoryPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/patients" element={<ProtectedRoute roles={["ADMIN","MEDECIN","INFIRMIER","SECRETAIRE"]}><PatientsPage /></ProtectedRoute>} />
          <Route path="/appointments" element={<ProtectedRoute roles={["ADMIN","SECRETAIRE","MEDECIN"]}><AppointmentsPage /></ProtectedRoute>} />
          <Route path="/invoices" element={<ProtectedRoute roles={["ADMIN","SECRETAIRE"]}><InvoicesPage /></ProtectedRoute>} />
          <Route path="/stocks" element={<ProtectedRoute roles={["ADMIN","PHARMACIEN","INFIRMIER"]}><StocksPage /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
