
import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';

// Sample cosmetic products data
const cosmeticProducts = [
  {
    id: 1,
    name: "Crème Hydratante Visage",
    category: "Soins Visage",
    price: "12 500 FCFA",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1974",
    isNew: true
  },
  {
    id: 2,
    name: "Huile Corporelle Naturelle",
    category: "Soins Corps",
    price: "15 000 FCFA",
    image: "https://images.unsplash.com/photo-1562887250-9a52d844ad30?q=80&w=1974",
    isNew: false
  },
  {
    id: 3,
    name: "Sérum Anti-âge Premium",
    category: "Soins Visage",
    price: "25 000 FCFA",
    image: "https://images.unsplash.com/photo-1573575155376-b5011dc496ee?q=80&w=1974",
    isNew: true
  },
  {
    id: 4,
    name: "Lotion Tonique Bio",
    category: "Soins Visage",
    price: "9 000 FCFA",
    image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?q=80&w=1972",
    isNew: false
  }
];

interface CosmeticShowcaseProps {
  title?: string;
  showViewAll?: boolean;
  limit?: number;
}

const CosmeticShowcase: React.FC<CosmeticShowcaseProps> = ({ 
  title = "Produits Cosmétiques en Vedette", 
  showViewAll = true,
  limit = 4
}) => {
  const displayProducts = cosmeticProducts.slice(0, limit);
  
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-pharmacy-dark-green">{title}</h2>
          {showViewAll && (
            <Link to="/pharmshop" className="text-pharmacy-blue hover:text-pharmacy-light-blue transition-colors font-medium">
              Voir Tous
            </Link>
          )}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map(product => (
            <ProductCard
              key={product.id}
              name={product.name}
              category={product.category}
              price={product.price}
              image={product.image}
              isNew={product.isNew}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CosmeticShowcase;
