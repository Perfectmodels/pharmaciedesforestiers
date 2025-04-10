
import React from 'react';
import Hero from '../components/Hero';
import FeatureSection from '../components/FeatureSection';
import CosmeticShowcase from '../components/CosmeticShowcase';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Index = () => {
  return (
    <div>
      <Hero 
        title="Pharmacie des Forestier" 
        subtitle="Votre santé et votre bien-être sont notre priorité absolue"
        ctaText="Nos Services"
        ctaLink="/about"
      />
      
      <FeatureSection />
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-pharmacy-dark-green">Bienvenue à la Pharmacie des Forestier</h2>
              <p className="text-gray-600 mb-4">
                Depuis plus de 15 ans, la Pharmacie des Forestier est au service de la communauté de Libreville, 
                offrant des produits pharmaceutiques de qualité et des conseils de santé personnalisés.
              </p>
              <p className="text-gray-600 mb-6">
                Notre équipe de pharmaciens qualifiés est dédiée à votre bien-être et est toujours disponible 
                pour répondre à vos questions et vous fournir les meilleurs conseils pour votre santé.
              </p>
              <Link to="/about" className="flex items-center text-pharmacy-green hover:text-pharmacy-dark-green font-medium">
                <span>En savoir plus</span>
                <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
            <div className="relative rounded-lg overflow-hidden shadow-lg h-96">
              <img 
                src="https://images.unsplash.com/photo-1586015555751-63c29a390c4f?q=80&w=2070" 
                alt="Pharmacien travaillant" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-pharmacy-blue/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-pharmacy-dark-green">Découvrez Notre Pharmshop</h2>
          <p className="text-gray-600 max-w-3xl mx-auto mb-10">
            Notre espace Pharmshop est dédié aux produits cosmétiques de haute qualité. Venez découvrir nos collections 
            exclusives pour prendre soin de votre peau, de vos cheveux et de votre bien-être général.
          </p>
          <Link to="/pharmshop" className="btn-primary">
            Visiter le Pharmshop
          </Link>
        </div>
      </section>
      
      <CosmeticShowcase />
    </div>
  );
};

export default Index;
