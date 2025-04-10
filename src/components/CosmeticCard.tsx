
import React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { Cosmetic } from "@/types/supabase";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

interface CosmeticCardProps {
  cosmetic: Cosmetic;
  index: number;
}

const CosmeticCard: React.FC<CosmeticCardProps> = ({ cosmetic, index }) => {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem({
      id: cosmetic.id,
      name: cosmetic.name,
      price: cosmetic.price,
      image_url: cosmetic.image_url,
      type: "cosmetic"
    });
    toast.success(`${cosmetic.name} ajouté au panier`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow relative">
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
          <Button className="bg-amber-500 hover:bg-amber-600" onClick={handleAddToCart}>
            <ShoppingCart className="h-4 w-4 mr-2" />
            Ajouter au panier
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default CosmeticCard;
