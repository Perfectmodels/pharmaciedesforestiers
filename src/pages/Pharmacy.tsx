
import React, { useState } from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { Filter, Search } from 'lucide-react';
import TabsSection from '../components/TabsSection';

// Données des produits pharmaceutiques par catégorie
const pharmaceuticalProducts = [
  {
    id: 1,
    name: "Paracétamol 500mg",
    category: "Médicaments sans ordonnance",
    price: "3 500 FCFA",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2830",
    isNew: false
  },
  {
    id: 2,
    name: "Ibuprofène 400mg",
    category: "Médicaments sans ordonnance",
    price: "4 200 FCFA",
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?q=80&w=2838",
    isNew: true
  },
  {
    id: 3,
    name: "Antibiotique Amoxicilline",
    category: "Médicaments sur ordonnance",
    price: "7 500 FCFA",
    image: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?q=80&w=2940",
    isNew: false
  },
  {
    id: 4,
    name: "Sirop pour la toux",
    category: "Médicaments sans ordonnance",
    price: "5 800 FCFA",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=2069",
    isNew: false
  },
  {
    id: 5,
    name: "Pansements adhésifs",
    category: "Premiers soins",
    price: "2 500 FCFA",
    image: "https://images.unsplash.com/photo-1584308074647-0dfa12d0c1ef?q=80&w=2830",
    isNew: false
  },
  {
    id: 6,
    name: "Antiseptique",
    category: "Premiers soins",
    price: "4 000 FCFA",
    image: "https://images.unsplash.com/photo-1583947581924-860bcc7b9899?q=80&w=2942",
    isNew: true
  },
  {
    id: 7,
    name: "Vitamines C",
    category: "Compléments alimentaires",
    price: "8 500 FCFA",
    image: "https://images.unsplash.com/photo-1577375729152-4c8b5fcda381?q=80&w=2080",
    isNew: false
  },
  {
    id: 8,
    name: "Complexe multivitamines",
    category: "Compléments alimentaires",
    price: "12 000 FCFA",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=2070",
    isNew: true
  },
  {
    id: 9,
    name: "Thermomètre digital",
    category: "Matériel médical",
    price: "15 000 FCFA",
    image: "https://images.unsplash.com/photo-1595131122548-2eefd5a3c381?q=80&w=1976",
    isNew: false
  },
  {
    id: 10,
    name: "Tensiomètre",
    category: "Matériel médical",
    price: "45 000 FCFA",
    image: "https://images.unsplash.com/photo-1612826188346-50d1b6fc9b49?q=80&w=2070",
    isNew: false
  },
  {
    id: 11,
    name: "Spray nasal",
    category: "Médicaments sans ordonnance",
    price: "6 000 FCFA",
    image: "https://images.unsplash.com/photo-1600959907681-9529326a58d0?q=80&w=1974",
    isNew: false
  },
  {
    id: 12,
    name: "Antidouleur musculaire",
    category: "Médicaments sans ordonnance",
    price: "8 000 FCFA",
    image: "https://images.unsplash.com/photo-1563213126-a4273aed2016?q=80&w=2070",
    isNew: false
  },
  {
    id: 13,
    name: "Antihistaminique",
    category: "Médicaments sur ordonnance",
    price: "7 200 FCFA",
    image: "https://images.unsplash.com/photo-1612154268736-61e1f6702408?q=80&w=2070",
    isNew: true
  },
  {
    id: 14,
    name: "Masques chirurgicaux",
    category: "Protection sanitaire",
    price: "3 000 FCFA",
    image: "https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=2832",
    isNew: false
  },
  {
    id: 15,
    name: "Gel hydroalcoolique",
    category: "Protection sanitaire",
    price: "2 500 FCFA",
    image: "https://images.unsplash.com/photo-1584483720412-ce931f4aefa8?q=80&w=2070",
    isNew: false
  }
];

// Obtenir les catégories uniques
const categories = ['Tous', ...new Set(pharmaceuticalProducts.map(product => product.category))];

const Pharmacy = () => {
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filtrer les produits par catégorie et recherche
  const filteredProducts = pharmaceuticalProducts.filter(product => {
    return (
      (selectedCategory === 'Tous' || product.category === selectedCategory) &&
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div>
      <Hero 
        title="Espace Pharmacie" 
        subtitle="Découvrez notre gamme complète de produits pharmaceutiques et de santé"
        imageBg="pharmacy"
      />
      
      <TabsSection />
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold mb-4 text-pharmacy-dark-green">Nos Produits Pharmaceutiques</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Notre pharmacie vous propose une large gamme de médicaments et produits de santé pour répondre à tous vos besoins.
              Nous vous garantissons des produits de qualité et des conseils professionnels.
            </p>
          </div>
          
          {/* Filtres et Recherche */}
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
          
          {/* Grille de produits */}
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

export default Pharmacy;
