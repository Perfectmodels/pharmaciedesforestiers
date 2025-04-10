
import React, { useState } from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { Filter, Search } from 'lucide-react';

// Sample expanded cosmetic products data
const allCosmeticProducts = [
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
  },
  {
    id: 5,
    name: "Shampooing Revitalisant",
    category: "Soins Cheveux",
    price: "8 500 FCFA",
    image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?q=80&w=1964",
    isNew: false
  },
  {
    id: 6,
    name: "Masque Facial Apaisant",
    category: "Soins Visage",
    price: "7 000 FCFA",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=1964",
    isNew: true
  },
  {
    id: 7,
    name: "Gel Douche Exfoliant",
    category: "Soins Corps",
    price: "6 500 FCFA",
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=1974",
    isNew: false
  },
  {
    id: 8,
    name: "Baume à Lèvres Protecteur",
    category: "Soins Visage",
    price: "4 000 FCFA",
    image: "https://images.unsplash.com/photo-1631730486572-5f2b58227487?q=80&w=1972",
    isNew: false
  },
  {
    id: 9,
    name: "Crème Mains Réparatrice",
    category: "Soins Corps",
    price: "5 500 FCFA",
    image: "https://images.unsplash.com/photo-1611262588019-db6cc2032da3?q=80&w=1974",
    isNew: false
  },
  {
    id: 10,
    name: "Masque Cheveux Nourrissant",
    category: "Soins Cheveux",
    price: "11 000 FCFA",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1935",
    isNew: true
  },
  {
    id: 11,
    name: "Eau Micellaire Démaquillante",
    category: "Soins Visage",
    price: "8 000 FCFA",
    image: "https://images.unsplash.com/photo-1624972639416-5276fbd59dc0?q=80&w=1974",
    isNew: false
  },
  {
    id: 12,
    name: "Huile Essentielle Lavande",
    category: "Aromathérapie",
    price: "10 000 FCFA",
    image: "https://images.unsplash.com/photo-1668175198397-95acd4a32a56?q=80&w=1972",
    isNew: false
  }
];

// Get unique categories
const categories = ['Tous', ...new Set(allCosmeticProducts.map(product => product.category))];

const Pharmshop = () => {
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter products by category and search query
  const filteredProducts = allCosmeticProducts.filter(product => {
    return (
      (selectedCategory === 'Tous' || product.category === selectedCategory) &&
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div>
      <Hero 
        title="Pharmshop - Espace Cosmétique" 
        subtitle="Découvrez notre sélection exclusive de produits cosmétiques pour votre bien-être"
        imageBg="cosmetics"
      />
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold mb-4 text-pharmacy-dark-green">Nos Produits Cosmétiques</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Notre Pharmshop propose une large gamme de produits cosmétiques de haute qualité pour répondre à tous vos besoins.
              Des soins visage aux soins capillaires, nous avons sélectionné pour vous les meilleurs produits.
            </p>
          </div>
          
          {/* Filter and Search */}
          <div className="mb-8 flex flex-col md:flex-row gap-4 justify-between">
            <div className="flex flex-wrap gap-2">
              <Filter size={20} className="text-pharmacy-dark-green mr-2" />
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm ${
                    selectedCategory === category 
                      ? 'bg-pharmacy-green text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher un produit..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-full w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-pharmacy-green/50"
              />
              <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
          </div>
          
          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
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
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-gray-500">Aucun produit trouvé pour votre recherche.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Pharmshop;
