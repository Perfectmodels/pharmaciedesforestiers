
import React from "react";
import Layout from "@/components/Layout";
import { motion } from "framer-motion";

const AboutPage = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-3xl font-bold text-primary mb-8">À propos de la Clinique des Anges</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <motion.div 
              className="bg-white rounded-lg shadow-md p-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-xl font-semibold mb-4 text-primary">Notre Histoire</h2>
              <p className="text-gray-700 mb-4">
                La Clinique des Anges est une clinique médicale privée située à Libreville (Ondogo). 
                Notre mission est d’offrir des soins de qualité, accessibles et sécurisés à nos patients, 
                grâce à une équipe pluridisciplinaire et des outils numériques modernes.
              </p>
              <p className="text-gray-700">
                Nous accompagnons nos patients sur tout le parcours de soins: consultations, examens, suivi, 
                pharmacie interne et facturation transparente.
              </p>
            </motion.div>
            
            <motion.div 
              className="rounded-lg overflow-hidden shadow-md h-64"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1586015555751-63bb77f4322b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                alt="Intérieur de notre pharmacie" 
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <motion.div 
              className="rounded-lg overflow-hidden shadow-md h-64"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80" 
                alt="Pharmaciens au travail" 
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
            
            <motion.div 
              className="bg-white rounded-lg shadow-md p-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <h2 className="text-xl font-semibold mb-4 text-primary">Notre mission</h2>
              <p className="text-gray-700">
                Notre mission est de promouvoir le bien-être et la santé de nos clients en fournissant:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-2 text-gray-700">
                <li>Des soins de médecine générale et spécialisée de qualité</li>
                <li>Un accompagnement personnalisé par nos professionnels de santé</li>
                <li>Un service attentif et respectueux des besoins individuels</li>
                <li>Des informations à jour sur la santé et le bien‑être</li>
              </ul>
            </motion.div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <motion.div 
              className="bg-white rounded-lg shadow-md p-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h2 className="text-xl font-semibold mb-4 text-primary">Notre équipe</h2>
              <p className="text-gray-700 mb-4">
                Notre équipe est composée de médecins, infirmiers, pharmaciens et personnels administratifs dévoués. 
                Chacun apporte son expertise pour vous offrir une prise en charge complète et efficace.
              </p>
              <p className="text-gray-700">
                Nous nous engageons à une formation continue pour rester à la pointe des connaissances pharmaceutiques 
                et pouvoir vous conseiller au mieux dans toutes vos démarches de santé.
              </p>
            </motion.div>
            
            <motion.div 
              className="rounded-lg overflow-hidden shadow-md h-64"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Pharmacien avec client" 
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
          </div>
          
          <motion.div 
            className="bg-white rounded-lg shadow-md p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <h2 className="text-xl font-semibold mb-4 text-primary">Nos Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div 
                className="border border-gray-200 rounded p-4 bg-green-50"
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ duration: 0.2 }}
              >
              <h3 className="font-medium text-green-700 mb-2">Médecine générale</h3>
                <p className="text-gray-700">
                  Dispensation de médicaments sur ordonnance, conseils sur les médicaments, 
                  suivi des traitements et pharmacovigilance.
                </p>
              </motion.div>
              <motion.div 
                className="border border-gray-200 rounded p-4 bg-amber-50"
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ duration: 0.2 }}
              >
                <h3 className="font-medium text-amber-600 mb-2">Pharmashop</h3>
                <p className="text-gray-700">
                  Large gamme de produits cosmétiques, de soins personnels et de bien-être 
                  sélectionnés par nos experts.
                </p>
              </motion.div>
              <motion.div 
                className="border border-gray-200 rounded p-4 bg-red-50"
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ duration: 0.2 }}
              >
              <h3 className="font-medium text-red-600 mb-2">Urgences et soins</h3>
                <p className="text-gray-700">
                  Service de consultation personnalisée avec nos pharmaciens pour toutes 
                  vos questions de santé.
                </p>
              </motion.div>
              <motion.div 
                className="border border-gray-200 rounded p-4 bg-blue-50"
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ duration: 0.2 }}
              >
                <h3 className="font-medium text-blue-600 mb-2">Livraison à domicile</h3>
                <p className="text-gray-700">
                  Service de livraison rapide pour les médicaments et produits dans notre zone de couverture.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default AboutPage;
