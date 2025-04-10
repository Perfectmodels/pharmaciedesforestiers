
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import AdviceForm from "@/components/advice/AdviceForm";
import Sidebar from "@/components/advice/Sidebar";
import PublicAdviceList from "@/components/advice/PublicAdviceList";
import { useIsMobile } from "@/hooks/use-mobile";

const AdvicePage = () => {
  const isMobile = useIsMobile();
  
  return (
    <Layout>
      <PageHeader
        title="Conseil de Pharmacien - Pharmacie des Forestiers"
        description="Posez vos questions à nos pharmaciens et recevez des conseils professionnels adaptés à vos besoins."
        align="center"
        bgColor="bg-gradient-to-r from-green-50 to-green-100"
        withAnimation={true}
      />
      
      <div className="container mx-auto px-4 py-6 md:py-8">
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
