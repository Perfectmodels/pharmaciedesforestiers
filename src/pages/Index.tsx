
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

// Define type for product categories
type ProductCategory = {
  id: string;
  name: string;
  description: string | null;
  is_pharmacy: boolean;
  created_at: string;
}

const Index = () => {
  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      // Work around type issues by using "any" here
      const { data, error } = await supabase
        .from('product_categories')
        .select('*')
        .limit(6);
      
      if (error) throw error;
      return data as ProductCategory[];
    }
  });

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/20 to-primary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold mb-4">Votre santé, notre priorité</h1>
            <p className="text-lg text-gray-700 mb-8">
              Découvrez notre gamme complète de produits pharmaceutiques et de beauté. Nos pharmaciens sont à votre service pour vous conseiller.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link to="/products">Nos produits</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/advice">Conseil personnalisé</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Nos catégories de produits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories?.map((category: ProductCategory) => (
              <div key={category.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <Button asChild variant="outline">
                    <Link to={`/categories/${category.id}`}>Voir les produits</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pharmacist Advice Section */}
      <section className="bg-primary/10 py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold mb-4">Besoin d'un conseil de pharmacien ?</h2>
              <p className="text-gray-700 mb-6">
                Nos pharmaciens experts sont disponibles pour répondre à toutes vos questions sur vos médicaments, symptômes ou préoccupations de santé.
              </p>
              <Button asChild size="lg">
                <Link to="/advice">Demander un conseil</Link>
              </Button>
            </div>
            <div className="md:w-1/2">
              <img 
                src="https://placehold.co/600x400/e2e8f0/1e293b?text=Pharmacien" 
                alt="Pharmacien" 
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
