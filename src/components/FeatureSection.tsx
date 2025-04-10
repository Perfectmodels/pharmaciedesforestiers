
import React from 'react';
import { Pill, Heart, Clock, ShoppingBag } from 'lucide-react';

const features = [
  {
    title: "Produits Pharmaceutiques",
    description: "Large gamme de médicaments et de produits de santé disponibles pour tous vos besoins médicaux.",
    icon: Pill,
    color: "text-pharmacy-green"
  },
  {
    title: "Cosmétiques de Qualité",
    description: "Notre Pharmshop propose des produits cosmétiques de haute qualité pour votre bien-être.",
    icon: Heart,
    color: "text-pharmacy-blue"
  },
  {
    title: "Service 7j/7",
    description: "Nous sommes ouverts tous les jours de la semaine pour vous servir avec professionnalisme.",
    icon: Clock,
    color: "text-pharmacy-green"
  },
  {
    title: "Conseils Personnalisés",
    description: "Notre équipe de pharmaciens est disponible pour vous prodiguer des conseils adaptés à vos besoins.",
    icon: ShoppingBag,
    color: "text-pharmacy-blue"
  }
];

const FeatureSection = () => {
  return (
    <section className="py-16 bg-pharmacy-beige">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-pharmacy-dark-green">Nos Services</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className={`${feature.color} mb-4`}>
                <feature.icon size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-pharmacy-dark">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
