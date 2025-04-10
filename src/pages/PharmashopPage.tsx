
import React from "react";
import Layout from "@/components/Layout";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, Search } from "lucide-react";
import { CosmeticCategory } from "@/types/supabase";
import { motion } from "framer-motion";
import ProductShowcase from "@/components/ProductShowcase";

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
      <div className="relative">
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
          <div className="relative w-full h-full pt-[56.25%]">
            <iframe 
              src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2FGrandePharmaciedesForestiers%2Fvideos%2F9438898679521292%2F&show_text=false&width=380&t=0" 
              className="absolute inset-0 w-full h-full"
              style={{ border: "none", overflow: "hidden" }}
              scrolling="no" 
              frameBorder="0" 
              allowFullScreen={true} 
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              title="Vidéo Pharmacie des Forestiers"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-amber-900/70 backdrop-blur-sm z-10"></div>
        <div className="relative container mx-auto px-4 py-24 z-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row justify-between items-center mb-12"
          >
            <div className="bg-white/90 p-8 rounded-lg shadow-lg backdrop-blur-sm max-w-2xl">
              <motion.h1 
                className="text-4xl font-bold text-amber-700"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Espace Pharmashop
              </motion.h1>
              <motion.p 
                className="text-gray-700 mt-4 text-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                Découvrez notre gamme de produits cosmétiques et de beauté sélectionnés par nos experts.
                Des soins pour tous les types de peau et tous les besoins.
              </motion.p>
              <motion.div 
                className="mt-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <Button asChild className="bg-amber-600 hover:bg-amber-700 shadow-md">
                  <Link to="/pharmashop/search" className="flex items-center gap-2">
                    <Search size={18} />
                    Rechercher un produit
                  </Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 -mt-10">
        {/* Product Showcase Component */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="bg-white rounded-lg shadow-xl p-6 mb-12"
        >
          <ProductShowcase />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="bg-white rounded-lg shadow-xl p-6 mb-12"
        >
          <h2 className="text-2xl font-bold text-amber-700 mb-6 text-center">Nos catégories de produits</h2>
          
          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600"></div>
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
                  className="bg-white rounded-lg shadow-md overflow-hidden border border-amber-100 hover:shadow-lg transition-all duration-300 hover:translate-y-[-5px]"
                >
                  <div className="h-40 overflow-hidden relative">
                    <img 
                      src={category.image_url || `https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80`} 
                      alt={category.name}
                      className="w-full h-full object-cover transition-all duration-500 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-amber-900/70 to-transparent flex items-end">
                      <div className="p-4">
                        <h2 className="text-xl font-bold text-white">{category.name}</h2>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 mb-6 line-clamp-3">{category.description}</p>
                    <Button 
                      asChild 
                      className="w-full bg-amber-500 hover:bg-amber-600 transition-all duration-300"
                    >
                      <Link to={`/pharmashop/category/${category.id}`}>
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
          className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-lg p-8 mt-12 shadow-md"
        >
          <h2 className="text-2xl font-bold text-amber-700 mb-4">Nos marques</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["Vichy", "La Roche-Posay", "Avène", "Bioderma", "L'Oréal", "Nuxe", "Kérastase", "Dior"].map((brand, index) => (
              <motion.div 
                key={brand}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center"
              >
                <div className="text-center">
                  <img 
                    src={`https://placehold.co/200x100/FFF9E8/DCAC5E?text=${brand}`} 
                    alt={brand} 
                    className="h-12 mx-auto object-contain"
                  />
                  <p className="font-semibold text-amber-600 mt-3">{brand}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default PharmashopPage;
