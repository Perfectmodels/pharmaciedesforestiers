
import React from "react";
import Layout from "@/components/Layout";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface CosmeticCategory {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  created_at: string;
}

const PharmashopPage = () => {
  const { data: categories, isLoading } = useQuery({
    queryKey: ['cosmetic-categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('cosmetic_categories')
        .select('*')
        .order('name');
      
      if (error) throw error;
      return data as CosmeticCategory[];
    }
  });

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-bold text-amber-700">Espace Pharmashop</h1>
            <p className="text-gray-600 mt-2">
              Découvrez notre gamme de produits cosmétiques et de beauté
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <Button className="bg-amber-600 hover:bg-amber-700">
              <Link to="/pharmashop/search">Rechercher un produit</Link>
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12">Chargement des catégories...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories?.map((category) => (
              <div 
                key={category.id}
                className="bg-white rounded-lg shadow-md overflow-hidden border border-amber-100 hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <Sparkles className="h-8 w-8 text-amber-500 mr-3" />
                    <h2 className="text-xl font-semibold text-amber-700">{category.name}</h2>
                  </div>
                  <p className="text-gray-600 mb-6">{category.description}</p>
                  <Button 
                    asChild 
                    className="w-full bg-amber-500 hover:bg-amber-600"
                  >
                    <Link to={`/pharmashop/category/${category.id}`}>
                      Voir les produits
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="bg-amber-50 rounded-lg p-8 mt-12">
          <h2 className="text-2xl font-bold text-amber-700 mb-4">Nos marques</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-center">
              <p className="font-semibold text-amber-600">Vichy</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-center">
              <p className="font-semibold text-amber-600">La Roche-Posay</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-center">
              <p className="font-semibold text-amber-600">Avène</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-center">
              <p className="font-semibold text-amber-600">Bioderma</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PharmashopPage;
