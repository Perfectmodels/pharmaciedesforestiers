
import Layout from "@/components/Layout";
import AdviceForm from "@/components/advice/AdviceForm";
import Sidebar from "@/components/advice/Sidebar";
import PublicAdviceList from "@/components/advice/PublicAdviceList";
import { useIsMobile } from "@/hooks/use-mobile";

const AdvicePage = () => {
  const isMobile = useIsMobile();
  
  return (
    <Layout>
      <div className="container mx-auto px-4 py-6 md:py-12">
        <h1 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-center">Conseil de Pharmacien - Pharmacie des Forestiers</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8">
          <div className={`${isMobile ? "order-1" : "lg:col-span-2"}`}>
            <AdviceForm />
          </div>
          <div className={`${isMobile ? "order-2" : ""}`}>
            <Sidebar />
          </div>
        </div>
        
        <PublicAdviceList />
      </div>
    </Layout>
  );
};

export default AdvicePage;
