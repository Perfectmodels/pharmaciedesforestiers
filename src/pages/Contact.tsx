
import React from 'react';
import Hero from '../components/Hero';
import ContactInfo from '../components/ContactInfo';
import { Send } from 'lucide-react';

const Contact = () => {
  return (
    <div>
      <Hero 
        title="Contactez-Nous" 
        subtitle="Notre équipe est à votre disposition pour répondre à toutes vos questions"
      />
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-pharmacy-dark-green">Envoyez-nous un Message</h2>
              <p className="text-gray-600 mb-8">
                Vous avez une question sur nos services, nos produits ou vous avez besoin d'informations spécifiques ? 
                N'hésitez pas à nous contacter en remplissant le formulaire ci-dessous.
              </p>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom Complet</label>
                    <input 
                      type="text" 
                      id="name" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pharmacy-green/50"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pharmacy-green/50"
                      placeholder="Votre email"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
                  <input 
                    type="text" 
                    id="subject" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pharmacy-green/50"
                    placeholder="Sujet de votre message"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea 
                    id="message" 
                    rows={6} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pharmacy-green/50"
                    placeholder="Votre message"
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="btn-primary flex items-center"
                >
                  <Send size={18} className="mr-2" />
                  Envoyer le Message
                </button>
              </form>
            </div>
            
            <div className="space-y-8">
              <ContactInfo />
              
              <div className="bg-white rounded-lg shadow-md p-6 h-80">
                <h3 className="text-xl font-bold mb-4 text-pharmacy-dark-green">Notre Emplacement</h3>
                {/* Google Maps placeholder - will need to be replaced with actual Google Maps integration */}
                <div className="bg-gray-200 h-full rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Carte Google Maps ici</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
