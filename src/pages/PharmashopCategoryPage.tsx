
import React from "react";
import Layout from "@/components/Layout";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Sparkles, ArrowLeft } from "lucide-react";
import { Cosmetic } from "@/types/supabase";
import CosmeticCard from "@/components/CosmeticCard";

const PharmashopCategoryPage = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  
  const { data: category, isLoading: categoryLoading } = useQuery({
    queryKey: ['cosmetic-category', categoryId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('cosmetic_categories')
        .select('*')
        .eq('id', categoryId)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!categoryId
  });
  
  const { data: cosmetics, isLoading: cosmeticsLoading } = useQuery({
    queryKey: ['cosmetics-by-category', categoryId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('cosmetics')
        .select('*')
        .eq('category_id', categoryId);
      
      if (error) throw error;
      
      // Map database fields to our interface
      return (data as any[]).map(item => ({
        ...item,
        in_stock: item.stock > 0 // Add in_stock property based on stock
      })) as Cosmetic[];
    },
    enabled: !!categoryId
  });
  
  const isLoading = categoryLoading || cosmeticsLoading;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center mb-8">
          <Button asChild variant="ghost" className="mr-4">
            <Link to="/pharmashop" className="flex items-center">
              <ArrowLeft className="mr-2" size={16} />
              Retour
            </Link>
          </Button>
          {!categoryLoading && category && (
            <h1 className="text-3xl font-bold text-amber-700">{category.name}</h1>
          )}
        </div>
        
        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          </div>
        ) : (
          <>
            {category && (
              <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <p className="text-gray-700">{category.description}</p>
              </div>
            )}
            
            {cosmetics && cosmetics.length > 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {cosmetics.map((cosmetic, index) => (
                  <CosmeticCard 
                    key={cosmetic.id}
                    cosmetic={cosmetic}
                    index={index}
                  />
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <Sparkles className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-700 mb-2">Aucun produit cosmétique trouvé</h3>
                <p className="text-gray-500">
                  Cette catégorie ne contient actuellement aucun produit cosmétique.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
};

export default PharmashopCategoryPage;
