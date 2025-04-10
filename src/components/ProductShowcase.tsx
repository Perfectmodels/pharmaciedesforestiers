
import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Sparkles } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

// Types for our curated products
interface CuratedProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  brand?: string;
  image_url?: string;
  category: string;
}

// Sample data for our curated products
const curatedProducts: CuratedProduct[] = [
  // Maquillage
  {
    id: "makeup-1",
    name: "Huda Beauty Desert Dusk Eyeshadow Palette",
    description: "Palette d'ombres à paupières avec des teintes chaudes.",
    price: 28000,
    brand: "Huda Beauty",
    image_url: "https://images.unsplash.com/photo-1596704017254-9d9653e05945?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Maquillage"
  },
  {
    id: "makeup-2",
    name: "MAC Cosmetics Pro Longwear Foundation",
    description: "Fond de teint longue tenue pour une couverture parfaite.",
    price: 22000,
    brand: "MAC Cosmetics",
    image_url: "https://images.unsplash.com/photo-1594205157039-0456738e8c63?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Maquillage"
  },
  {
    id: "makeup-3",
    name: "Anastasia Beverly Hills Brow Wiz",
    description: "Crayon à sourcils pour un look naturel.",
    price: 12500,
    brand: "Anastasia Beverly Hills",
    image_url: "https://images.unsplash.com/photo-1591375372178-04d308f8775c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Maquillage"
  },
  {
    id: "makeup-4",
    name: "Nyx Soft Matte Lip Cream",
    description: "Baume à lèvres mat avec une texture crémeuse.",
    price: 5500,
    brand: "Nyx",
    image_url: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Maquillage"
  },
  {
    id: "makeup-5",
    name: "Fenty Beauty Pro Filt'r Foundation",
    description: "Fond de teint avec une large gamme de teintes.",
    price: 24000,
    brand: "Fenty Beauty",
    image_url: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Maquillage"
  },
  
  // Parfums
  {
    id: "perfume-1",
    name: "Chanel No. 5 Eau de Parfum",
    description: "Parfum classique et élégant.",
    price: 65000,
    brand: "Chanel",
    image_url: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Parfums"
  },
  {
    id: "perfume-2",
    name: "Dior J'Adore Eau de Parfum",
    description: "Fragrance luxueuse pour femmes.",
    price: 58000,
    brand: "Dior",
    image_url: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Parfums"
  },
  {
    id: "perfume-3",
    name: "Yves Saint Laurent Black Opium Eau de Parfum",
    description: "Parfum audacieux et moderne.",
    price: 49500,
    brand: "Yves Saint Laurent",
    image_url: "https://images.unsplash.com/photo-1590736970619-77fccc559c52?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Parfums"
  },
  {
    id: "perfume-4",
    name: "Calvin Klein Euphoria Eau de Parfum",
    description: "Fragrance sensuelle et intense.",
    price: 36000,
    brand: "Calvin Klein",
    image_url: "https://images.unsplash.com/photo-1595425964071-2fd5f3444702?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Parfums"
  },
  {
    id: "perfume-5",
    name: "Tom Ford Black Orchid Eau de Parfum",
    description: "Parfum riche et sophistiqué.",
    price: 75000,
    brand: "Tom Ford",
    image_url: "https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Parfums"
  },
  
  // Soins des cheveux
  {
    id: "hair-1",
    name: "Kérastase Discipline Fluidissime Shampoo",
    description: "Shampooing pour cheveux frisés et indisciplinés.",
    price: 18500,
    brand: "Kérastase",
    image_url: "https://images.unsplash.com/photo-1585751119414-ef2636f8aede?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Soins des cheveux"
  },
  {
    id: "hair-2",
    name: "Moroccanoil Moisture Repair Shampoo",
    description: "Shampooing hydratant pour cheveux secs.",
    price: 16000,
    brand: "Moroccanoil",
    image_url: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Soins des cheveux"
  },
  {
    id: "hair-3",
    name: "L'Oréal Professionnel Absolut Repair Shampoo",
    description: "Shampooing réparateur pour cheveux abîmés.",
    price: 12000,
    brand: "L'Oréal Professionnel",
    image_url: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Soins des cheveux"
  },
  {
    id: "hair-4",
    name: "Redken Extreme Strength Shampoo",
    description: "Shampooing pour renforcer les cheveux.",
    price: 14500,
    brand: "Redken",
    image_url: "https://images.unsplash.com/photo-1556379092-dca659be486c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Soins des cheveux"
  },
  {
    id: "hair-5",
    name: "Bumble and bumble Hairdresser's Invisible Oil",
    description: "Huile capillaire pour cheveux secs.",
    price: 20000,
    brand: "Bumble and Bumble",
    image_url: "https://images.unsplash.com/photo-1590004987778-bece5c9adab6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Soins des cheveux"
  },
  
  // Soins du corps
  {
    id: "body-1",
    name: "Nuxe Huile Prodigieuse",
    description: "Huile sèche multifonctionnelle pour peau et cheveux.",
    price: 26000,
    brand: "Nuxe",
    image_url: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Soins du corps"
  },
  {
    id: "body-2",
    name: "L'Occitane en Provence Shea Butter Extra Gentle Body Cream",
    description: "Crème corporelle nourrissante à la beurre de karité.",
    price: 22500,
    brand: "L'Occitane",
    image_url: "https://images.unsplash.com/photo-1626273849329-7834d14525e6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Soins du corps"
  },
  {
    id: "body-3",
    name: "Vichy Ideal Body Lait-Sérum Hydratant",
    description: "Lait-sérum hydratant pour le corps.",
    price: 15000,
    brand: "Vichy",
    image_url: "https://images.unsplash.com/photo-1601049340569-9a25130b6209?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Soins du corps"
  },
  {
    id: "body-4",
    name: "La Roche-Posay Lipikar Baume AP+M",
    description: "Baume relipidant pour peaux sensibles.",
    price: 16500,
    brand: "La Roche-Posay",
    image_url: "https://images.unsplash.com/photo-1617897903246-719242758050?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Soins du corps"
  },
  {
    id: "body-5",
    name: "Bioderma Atoderm Crème Ultra-Nourrissante",
    description: "Crème corporelle pour peaux sèches.",
    price: 13000,
    brand: "Bioderma",
    image_url: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Soins du corps"
  },
  
  // Soins du visage
  {
    id: "face-1",
    name: "La Roche-Posay Toleriane Ultra Fluid",
    description: "Crème hydratante légère pour peaux sensibles.",
    price: 19000,
    brand: "La Roche-Posay",
    image_url: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Soins du visage"
  },
  {
    id: "face-2",
    name: "Vichy Minéral 89",
    description: "Sérums hydratants avec des minéraux pour une peau éclatante.",
    price: 17500,
    brand: "Vichy",
    image_url: "https://images.unsplash.com/photo-1570194065650-d99fb4a8e0f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Soins du visage"
  },
  {
    id: "face-3",
    name: "Avène Cicalfate Cream",
    description: "Crème pour réparer les peaux irritées.",
    price: 14000,
    brand: "Avène",
    image_url: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Soins du visage"
  },
  {
    id: "face-4",
    name: "Bioderma Sensibio H2O",
    description: "Démaquillant micellaire pour peaux sensibles.",
    price: 9500,
    brand: "Bioderma",
    image_url: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Soins du visage"
  },
  {
    id: "face-5",
    name: "Neutrogena Hydrating Facial Moisturizer",
    description: "Crème hydratante pour le visage.",
    price: 8500,
    brand: "Neutrogena",
    image_url: "https://images.unsplash.com/photo-1564208900194-d3d404f0310d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: "Soins du visage"
  }
];

const ProductShowcase: React.FC = () => {
  const { addItem } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("Maquillage");
  
  const categories = ["Maquillage", "Parfums", "Soins des cheveux", "Soins du corps", "Soins du visage"];
  
  const filteredProducts = curatedProducts.filter(product => 
    product.category === selectedCategory
  );
  
  const handleAddToCart = (product: CuratedProduct) => {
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
    <div className="pb-12">
      <h2 className="text-3xl font-bold text-amber-700 text-center mb-8">Nos produits populaires</h2>
      
      <Tabs 
        defaultValue="Maquillage" 
        className="w-full"
        onValueChange={setSelectedCategory}
      >
        <TabsList className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-8">
          {categories.map(category => (
            <TabsTrigger 
              key={category} 
              value={category}
              className="bg-amber-50 data-[state=active]:bg-amber-600 data-[state=active]:text-white"
            >
              {category}
            </TabsTrigger>
          ))}
        </TabsList>
        
        {categories.map(category => (
          <TabsContent key={category} value={category} className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow relative">
                    <div className="h-48 overflow-hidden bg-amber-50 flex items-center justify-center">
                      {product.image_url ? (
                        <img 
                          src={product.image_url} 
                          alt={product.name} 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Sparkles className="h-16 w-16 text-amber-200" />
                      )}
                    </div>
                    <CardHeader>
                      <CardTitle className="line-clamp-1">{product.name}</CardTitle>
                      <CardDescription className="text-amber-600">
                        {product.brand || "Produit de beauté"}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="line-clamp-3 text-gray-600">{product.description}</p>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <span className="font-semibold text-amber-700">{product.price.toLocaleString()} FCFA</span>
                      <Button className="bg-amber-500 hover:bg-amber-600" onClick={() => handleAddToCart(product)}>
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Ajouter au panier
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default ProductShowcase;
