
import Layout from "@/components/Layout";
import AdviceForm from "@/components/advice/AdviceForm";
import Sidebar from "@/components/advice/Sidebar";
import PublicAdviceList from "@/components/advice/PublicAdviceList";

const AdvicePage = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8 text-center">Conseil de Pharmacien - Pharmacie des Forestiers</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <AdviceForm />
          <Sidebar />
        </div>
        
        <PublicAdviceList />
      </div>
    </Layout>
  );
};

export default AdvicePage;
