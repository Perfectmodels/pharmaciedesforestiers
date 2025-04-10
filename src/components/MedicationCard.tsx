
import React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pill, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { Medication } from "@/types/supabase";
import { useCart } from "@/contexts/CartContext";

interface MedicationCardProps {
  medication: Medication;
  index: number;
}

const MedicationCard: React.FC<MedicationCardProps> = ({ medication, index }) => {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem({
      id: medication.id,
      name: medication.name,
      price: medication.price,
      image_url: medication.image_url,
      type: "medication"
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow">
        <div className="h-48 overflow-hidden bg-green-50 flex items-center justify-center">
          {medication.image_url ? (
            <img 
              src={medication.image_url} 
              alt={medication.name} 
              className="w-full h-full object-cover"
            />
          ) : (
            <Pill className="h-16 w-16 text-green-200" />
          )}
        </div>
        <CardHeader>
          <CardTitle>{medication.name}</CardTitle>
          <CardDescription>
            {medication.is_prescription_required && (
              <span className="inline-block bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded mt-1">
                Nécessite une ordonnance
              </span>
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="line-clamp-3 text-gray-600">{medication.description}</p>
        </CardContent>
        <CardFooter className="flex justify-between">
          <span className="font-semibold text-green-700">{medication.price.toLocaleString()} FCFA</span>
          <Button className="bg-green-600 hover:bg-green-700" onClick={handleAddToCart}>
            <ShoppingCart className="h-4 w-4 mr-2" />
            Ajouter
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default MedicationCard;
