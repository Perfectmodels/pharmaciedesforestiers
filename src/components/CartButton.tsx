
import { useCart } from "@/contexts/CartContext";
import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const CartButton = () => {
  const { totalItems } = useCart();

  return (
    <Button 
      asChild 
      variant={totalItems > 0 ? "default" : "ghost"} 
      className={`relative ${totalItems > 0 ? 'bg-amber-600 hover:bg-amber-700' : ''}`}
    >
      <Link to="/cart">
        <ShoppingCart className="h-5 w-5" />
        {totalItems > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center"
          >
            {totalItems}
          </motion.span>
        )}
        {totalItems > 0 && (
          <span className="ml-2 hidden sm:inline">
            Panier ({totalItems})
          </span>
        )}
      </Link>
    </Button>
  );
};

export default CartButton;
