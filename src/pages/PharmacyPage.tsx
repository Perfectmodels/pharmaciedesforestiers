
import React from "react";
import Layout from "@/components/Layout";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Pill } from "lucide-react";

interface MedicationCategory {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  created_at: string;
}

const PharmacyPage = () => {
  const { data: categories, isLoading } = useQuery({
    queryKey: ['medication-categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('medication_categories')
        .select('*')
        .order('name');
      
      if (error) throw error;
      return data as MedicationCategory[];
    }
  });

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-bold text-green-800">Espace Pharmacie</h1>
            <p className="text-gray-600 mt-2">
              Tous vos médicaments et produits de santé à la Pharmacie des Forestiers
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <Button className="bg-green-700 hover:bg-green-800">
              <Link to="/pharmacy/search">Rechercher un médicament</Link>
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
                className="bg-white rounded-lg shadow-md overflow-hidden border border-green-100 hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <Pill className="h-8 w-8 text-green-600 mr-3" />
                    <h2 className="text-xl font-semibold text-green-800">{category.name}</h2>
                  </div>
                  <p className="text-gray-600 mb-6">{category.description}</p>
                  <Button 
                    asChild 
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    <Link to={`/pharmacy/category/${category.id}`}>
                      Voir les produits
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="bg-green-50 rounded-lg p-8 mt-12">
          <h2 className="text-2xl font-bold text-green-800 mb-4">Informations importantes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-green-700 mb-2">Ordonnances</h3>
              <p className="text-gray-600">
                Certains médicaments nécessitent une ordonnance. Veuillez consulter un médecin avant tout achat.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-green-700 mb-2">Conseils sanitaires</h3>
              <p className="text-gray-600">
                Nos pharmaciens sont disponibles pour vous conseiller sur l'utilisation de vos médicaments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PharmacyPage;
