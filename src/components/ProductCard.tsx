
import React from 'react';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  name: string;
  category: string;
  price: string;
  image: string;
  isNew?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  name, 
  category, 
  price, 
  image,
  isNew = false
}) => {
  return (
    <div className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
      {isNew && (
        <div className="absolute top-2 right-2 z-10 bg-pharmacy-blue text-white text-xs font-bold px-2 py-1 rounded-full">
          Nouveau
        </div>
      )}
      
      <div className="relative h-64 overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
          <button className="bg-pharmacy-green hover:bg-pharmacy-dark-green text-white px-4 py-2 rounded-md flex items-center text-sm">
            <ShoppingCart size={16} className="mr-2" />
            Voir Détails
          </button>
        </div>
      </div>
      
      <div className="p-4">
        <div className="text-sm text-pharmacy-green font-medium mb-1">{category}</div>
        <h3 className="font-medium text-lg mb-2 text-pharmacy-dark">{name}</h3>
        <div className="flex justify-between items-center">
          <span className="font-bold text-pharmacy-dark-green">{price}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
