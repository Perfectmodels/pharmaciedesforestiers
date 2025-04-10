
import React, { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Search, ArrowLeft, Sparkles, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { Cosmetic } from "@/types/supabase";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import CosmeticCard from "@/components/CosmeticCard";

// Sample data for expanded catalog - making sure brand is not optional but nullable to match Cosmetic interface
interface ExtendedCosmetic extends Omit<Cosmetic, 'brand'> {
  brand: string | null;
}

// This would be a subset of your products from the ProductShowcase component
const sampleProducts: ExtendedCosmetic[] = [
  {
    id: "makeup-1",
    name: "Huda Beauty Desert Dusk Eyeshadow Palette",
    description: "Palette d'ombres à paupières avec des teintes chaudes.",
    price: 28000,
    brand: "Huda Beauty",
    image_url: "https://images.unsplash.com/photo-1596704017254-9d9653e05945?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category_id: "",
    stock: 10,
    created_at: "",
    updated_at: "",
    in_stock: true
  },
  {
    id: "perfume-1",
    name: "Chanel No. 5 Eau de Parfum",
    description: "Parfum classique et élégant.",
    price: 65000,
    brand: "Chanel",
    image_url: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category_id: "",
    stock: 5,
    created_at: "",
    updated_at: "",
    in_stock: true
  },
  {
    id: "hair-1",
    name: "Kérastase Discipline Fluidissime Shampoo",
    description: "Shampooing pour cheveux frisés et indisciplinés.",
    price: 18500,
    brand: "Kérastase",
    image_url: "https://images.unsplash.com/photo-1585751119414-ef2636f8aede?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category_id: "",
    stock: 15,
    created_at: "",
    updated_at: "",
    in_stock: true
  },
  {
    id: "body-1",
    name: "Nuxe Huile Prodigieuse",
    description: "Huile sèche multifonctionnelle pour peau et cheveux.",
    price: 26000,
    brand: "Nuxe",
    image_url: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category_id: "",
    stock: 8,
    created_at: "",
    updated_at: "",
    in_stock: true
  },
  {
    id: "face-1",
    name: "La Roche-Posay Toleriane Ultra Fluid",
    description: "Crème hydratante légère pour peaux sensibles.",
    price: 19000,
    brand: "La Roche-Posay",
    image_url: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category_id: "",
    stock: 12,
    created_at: "",
    updated_at: "",
    in_stock: true
  },
  {
    id: "makeup-2",
    name: "MAC Cosmetics Pro Longwear Foundation",
    description: "Fond de teint longue tenue pour une couverture parfaite.",
    price: 22000,
    brand: "MAC Cosmetics",
    image_url: "https://images.unsplash.com/photo-1594205157039-0456738e8c63?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category_id: "",
    stock: 7,
    created_at: "",
    updated_at: "",
    in_stock: true
  },
  {
    id: "perfume-2",
    name: "Dior J'Adore Eau de Parfum",
    description: "Fragrance luxueuse pour femmes.",
    price: 58000,
    brand: "Dior",
    image_url: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category_id: "",
    stock: 6,
    created_at: "",
    updated_at: "",
    in_stock: true
  },
  {
    id: "face-2",
    name: "Vichy Minéral 89",
    description: "Sérums hydratants avec des minéraux pour une peau éclatante.",
    price: 17500,
    brand: "Vichy",
    image_url: "https://images.unsplash.com/photo-1570194065650-d99fb4a8e0f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category_id: "",
    stock: 10,
    created_at: "",
    updated_at: "",
    in_stock: true
  }
];

const PharmashopSearchPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAllProducts, setShowAllProducts] = useState(false);
  const { addItem } = useCart();
  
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

  // Combine database results with sample products if showAllProducts is true
  const displayProducts = React.useMemo(() => {
    if (showAllProducts) {
      const dbProducts = cosmetics || [];
      
      // Filter sample products that match the search term if there is one
      const filteredSampleProducts = searchTerm
        ? sampleProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (product.brand && product.brand.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()))
          )
        : sampleProducts;
      
      // Combine both sources and remove duplicates by id
      const combinedProducts = [...dbProducts];
      
      // Add sample products that don't exist in the database results
      filteredSampleProducts.forEach(sampleProduct => {
        if (!combinedProducts.some(product => product.id === sampleProduct.id)) {
          combinedProducts.push(sampleProduct as Cosmetic);
        }
      });
      
      return combinedProducts;
    }
    
    return cosmetics || [];
  }, [cosmetics, showAllProducts, searchTerm]);

  const handleAddToCart = (product: Cosmetic) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image_url: product.image_url,
      type: "cosmetic"
    });
    toast.success(`${product.name} ajouté au panier`);
  };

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
          <div className="flex justify-center mt-4">
            <Button 
              variant="outline" 
              onClick={() => setShowAllProducts(!showAllProducts)}
              className="border-amber-500 text-amber-600 hover:bg-amber-50"
            >
              {showAllProducts ? "Afficher uniquement les résultats de la base de données" : "Afficher tous les produits disponibles"}
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          </div>
        ) : displayProducts && displayProducts.length > 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {displayProducts.map((cosmetic, index) => (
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
              {searchTerm ? 
                `Aucun résultat pour "${searchTerm}"` : 
                "Utilisez la barre de recherche pour trouver des produits cosmétiques"}
            </p>
            {searchTerm && (
              <Button 
                className="mt-4 bg-amber-500 hover:bg-amber-600"
                onClick={() => setShowAllProducts(true)}
              >
                Afficher tous les produits disponibles
              </Button>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default PharmashopSearchPage;
