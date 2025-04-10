
import React from "react";
import Layout from "@/components/Layout";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Pill, ArrowLeft } from "lucide-react";
import { Medication } from "@/types/supabase";
import MedicationCard from "@/components/MedicationCard";

const PharmacyCategoryPage = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  
  const { data: category, isLoading: categoryLoading } = useQuery({
    queryKey: ['medication-category', categoryId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('medication_categories')
        .select('*')
        .eq('id', categoryId)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!categoryId
  });
  
  const { data: medications, isLoading: medicationsLoading } = useQuery({
    queryKey: ['medications-by-category', categoryId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('medications')
        .select('*')
        .eq('category_id', categoryId);
      
      if (error) throw error;
      
      // Map database fields to our interface
      return (data as any[]).map(item => ({
        ...item,
        in_stock: item.stock > 0 // Add in_stock property based on stock
      })) as Medication[];
    },
    enabled: !!categoryId
  });
  
  const isLoading = categoryLoading || medicationsLoading;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center mb-8">
          <Button asChild variant="ghost" className="mr-4">
            <Link to="/pharmacy" className="flex items-center">
              <ArrowLeft className="mr-2" size={16} />
              Retour
            </Link>
          </Button>
          {!categoryLoading && category && (
            <h1 className="text-3xl font-bold text-green-800">{category.name}</h1>
          )}
        </div>
        
        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
          </div>
        ) : (
          <>
            {category && (
              <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <p className="text-gray-700">{category.description}</p>
              </div>
            )}
            
            {medications && medications.length > 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {medications.map((medication, index) => (
                  <MedicationCard 
                    key={medication.id}
                    medication={medication}
                    index={index}
                  />
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <Pill className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-700 mb-2">Aucun médicament trouvé</h3>
                <p className="text-gray-500">
                  Cette catégorie ne contient actuellement aucun médicament.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
};

export default PharmacyCategoryPage;
