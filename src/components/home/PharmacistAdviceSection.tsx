
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

const PharmacistAdviceSection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-green-50 via-green-100 to-amber-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div 
            className="md:w-1/2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Besoin d'un conseil de pharmacien ?</h2>
            <p className="text-gray-700 mb-6">
              Nos pharmaciens experts de la Pharmacie des Forestiers sont disponibles pour répondre à toutes vos questions sur vos médicaments, symptômes ou préoccupations de santé.
            </p>
            <Button asChild size="lg" className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-md">
              <Link to="/advice" className="flex items-center gap-2">
                <Heart size={18} />
                Demander un conseil
              </Link>
            </Button>
          </motion.div>
          <motion.div 
            className="md:w-1/2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <img 
              src="https://images.unsplash.com/photo-1631549916768-4119b4123a21?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
              alt="Pharmacien" 
              className="rounded-lg shadow-xl w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PharmacistAdviceSection;
