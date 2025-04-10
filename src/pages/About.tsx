
import React from 'react';
import Hero from '../components/Hero';
import { Users, Award, Heart, Clock } from 'lucide-react';

const About = () => {
  return (
    <div>
      <Hero 
        title="À Propos de Nous" 
        subtitle="Découvrez l'histoire et les valeurs de la Pharmacie des Forestier"
      />
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-pharmacy-dark-green">Notre Histoire</h2>
              <p className="text-gray-600 mb-4">
                Fondée en 2005, la Pharmacie des Forestier est née de la vision du Dr. Forestier, pharmacien 
                passionné par la santé publique et le bien-être. Située au cœur de Libreville, notre pharmacie 
                s'est rapidement imposée comme un établissement de référence dans la région.
              </p>
              <p className="text-gray-600">
                Au fil des années, nous avons évolué pour répondre aux besoins changeants de notre communauté, 
                tout en maintenant notre engagement envers l'excellence et le service personnalisé. En 2015, 
                nous avons créé notre espace "Pharmshop" dédié aux produits cosmétiques de qualité pour compléter 
                notre offre de services.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1576602976047-174e57a47881?q=80&w=1969" 
                alt="Notre pharmacie" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-pharmacy-beige">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center text-pharmacy-dark-green">Nos Valeurs</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pharmacy-green/10 mb-4">
                <Users className="text-pharmacy-green" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-pharmacy-dark">Professionnalisme</h3>
              <p className="text-gray-600">Notre équipe de pharmaciens qualifiés s'engage à offrir des services et des conseils de la plus haute qualité.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pharmacy-blue/10 mb-4">
                <Award className="text-pharmacy-blue" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-pharmacy-dark">Excellence</h3>
              <p className="text-gray-600">Nous recherchons l'excellence dans tout ce que nous faisons, de la sélection des produits au service client.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pharmacy-green/10 mb-4">
                <Heart className="text-pharmacy-green" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-pharmacy-dark">Compassion</h3>
              <p className="text-gray-600">Nous traitons chaque client avec empathie et respect, comprenant que la santé est un sujet personnel.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pharmacy-blue/10 mb-4">
                <Clock className="text-pharmacy-blue" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-pharmacy-dark">Disponibilité</h3>
              <p className="text-gray-600">Nous sommes disponibles 7j/7 pour répondre à vos besoins urgents et vous offrir un service continu.</p>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center text-pharmacy-dark-green">Notre Équipe</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="rounded-full overflow-hidden w-48 h-48 mx-auto mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1622902046580-2b47f47f5471?q=80&w=1974" 
                  alt="Dr. Forestier" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-pharmacy-dark">Dr. Jean Forestier</h3>
              <p className="text-pharmacy-green mb-2">Pharmacien Fondateur</p>
              <p className="text-gray-600 px-4">Plus de 25 ans d'expérience en pharmacie et en gestion d'établissements de santé.</p>
            </div>
            
            <div className="text-center">
              <div className="rounded-full overflow-hidden w-48 h-48 mx-auto mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=1974" 
                  alt="Dr. Adama" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-pharmacy-dark">Dr. Marie Adama</h3>
              <p className="text-pharmacy-green mb-2">Pharmacienne en Chef</p>
              <p className="text-gray-600 px-4">Spécialiste en pharmacologie clinique avec une expertise en conseils personnalisés.</p>
            </div>
            
            <div className="text-center">
              <div className="rounded-full overflow-hidden w-48 h-48 mx-auto mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1618498082410-b4aa22193b38?q=80&w=1970" 
                  alt="Dr. Moussavou" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-pharmacy-dark">Dr. Pierre Moussavou</h3>
              <p className="text-pharmacy-green mb-2">Responsable Pharmshop</p>
              <p className="text-gray-600 px-4">Expert en dermo-cosmétique avec une passion pour les produits naturels et bio.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
