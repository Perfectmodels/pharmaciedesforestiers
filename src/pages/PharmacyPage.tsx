
import React, { useEffect } from "react";
import Layout from "@/components/Layout";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Pill, Search } from "lucide-react";
import { MedicationCategory } from "@/types/supabase";
import { motion } from "framer-motion";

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
      <div 
        className="relative"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1586015555751-63c29b8cd5eb?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed"
        }}
      >
        <div className="absolute inset-0 bg-green-900/40 backdrop-blur-sm"></div>
        <div className="relative container mx-auto px-4 py-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row justify-between items-center mb-12"
          >
            <div className="bg-white/90 p-8 rounded-lg shadow-lg backdrop-blur-sm max-w-2xl">
              <motion.h1 
                className="text-4xl font-bold text-green-800"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Espace Pharmacie
              </motion.h1>
              <motion.p 
                className="text-gray-700 mt-4 text-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                Tous vos médicaments et produits de santé à la Pharmacie des Forestiers. 
                Notre équipe de pharmaciens qualifiés est à votre disposition pour vous conseiller.
              </motion.p>
              <motion.div 
                className="mt-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <Button asChild className="bg-green-700 hover:bg-green-800 shadow-md">
                  <Link to="/pharmacy/search" className="flex items-center gap-2">
                    <Search size={18} />
                    Rechercher un médicament
                  </Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 -mt-10">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="bg-white rounded-lg shadow-xl p-6 mb-12"
        >
          <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">Nos catégories de médicaments</h2>
          
          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-700"></div>
              <p className="mt-4 text-gray-600">Chargement des catégories...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {categories?.map((category, index) => (
                <motion.div 
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-lg shadow-md overflow-hidden border border-green-100 hover:shadow-lg transition-all duration-300 hover:translate-y-[-5px]"
                >
                  <div className="h-40 overflow-hidden relative">
                    <img 
                      src={category.image_url || `https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80`} 
                      alt={category.name}
                      className="w-full h-full object-cover transition-all duration-500 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-green-900/70 to-transparent flex items-end">
                      <div className="p-4">
                        <h2 className="text-xl font-bold text-white">{category.name}</h2>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 mb-6 line-clamp-3">{category.description}</p>
                    <Button 
                      asChild 
                      className="w-full bg-green-600 hover:bg-green-700 transition-all duration-300"
                    >
                      <Link to={`/pharmacy/category/${category.id}`}>
                        Voir les produits
                      </Link>
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-8 mt-12 shadow-md"
        >
          <h2 className="text-2xl font-bold text-green-800 mb-4">Informations importantes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
              <div className="flex items-center mb-3">
                <Pill className="h-6 w-6 text-green-600 mr-2" />
                <h3 className="text-lg font-semibold text-green-700">Ordonnances</h3>
              </div>
              <p className="text-gray-600">
                Certains médicaments nécessitent une ordonnance. Veuillez consulter un médecin avant tout achat.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
              <div className="flex items-center mb-3">
                <Pill className="h-6 w-6 text-green-600 mr-2" />
                <h3 className="text-lg font-semibold text-green-700">Conseils sanitaires</h3>
              </div>
              <p className="text-gray-600">
                Nos pharmaciens sont disponibles pour vous conseiller sur l'utilisation de vos médicaments.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default PharmacyPage;
