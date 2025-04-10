
import React, { useState } from "react";
import Layout from "@/components/Layout";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Search, ArrowLeft, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Cosmetic } from "@/types/supabase";

const PharmashopSearchPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const { data: cosmetics, isLoading } = useQuery({
    queryKey: ['cosmetics', searchTerm],
    queryFn: async () => {
      const query = supabase
        .from('cosmetics')
        .select('*');
        
      if (searchTerm) {
        query.ilike('name', `%${searchTerm}%`);
      }
      
      const { data, error } = await query;
      
      if (error) throw error;
      
      // Map database fields to our interface
      return (data as any[]).map(item => ({
        ...item,
        in_stock: item.stock > 0 // Add in_stock property based on stock
      })) as Cosmetic[];
    },
    enabled: true
  });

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
          <h1 className="text-3xl font-bold text-amber-700">Recherche de produits cosmétiques</h1>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <Input
              type="text"
              placeholder="Rechercher un produit cosmétique..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 py-6 text-lg border-amber-200 focus:border-amber-500 focus:ring-amber-500"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          </div>
        ) : cosmetics && cosmetics.length > 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {cosmetics.map((cosmetic, index) => (
              <motion.div
                key={cosmetic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow">
                  <div className="h-48 overflow-hidden bg-amber-50 flex items-center justify-center">
                    {cosmetic.image_url ? (
                      <img 
                        src={cosmetic.image_url} 
                        alt={cosmetic.name} 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Sparkles className="h-16 w-16 text-amber-200" />
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle>{cosmetic.name}</CardTitle>
                    <CardDescription className="text-amber-600">
                      {cosmetic.brand || "Produit de beauté"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="line-clamp-3 text-gray-600">{cosmetic.description}</p>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <span className="font-semibold text-amber-700">{cosmetic.price.toLocaleString()} FCFA</span>
                    <Button className="bg-amber-500 hover:bg-amber-600">
                      En savoir plus
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <Sparkles className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-700 mb-2">Aucun produit cosmétique trouvé</h3>
            <p className="text-gray-500">
              {searchTerm ? 
                `Aucun résultat pour "${searchTerm}"` : 
                "Utilisez la barre de recherche pour trouver des produits cosmétiques"}
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default PharmashopSearchPage;
