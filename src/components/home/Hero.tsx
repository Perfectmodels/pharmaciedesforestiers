
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Pill, Sparkles } from "lucide-react";
import { useRef, useEffect, useState } from "react";

const Hero = () => {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  
  return (
    <section className="relative h-[80vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=2000&auto=format&fit=crop"
          alt="Clinique des Anges"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl bg-white/90 p-8 rounded-lg shadow-xl backdrop-blur-sm"
        >
          <motion.h1 
            className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-green-800 to-amber-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Clinique des Anges
          </motion.h1>
          <motion.p 
            className="text-lg text-gray-700 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            Clinique privée à Libreville (Ondogo). Soins de qualité, rendez-vous en ligne, suivi patient et facturation sécurisée.
          </motion.p>
          <motion.div 
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            <Button asChild size="lg" className="bg-green-700 hover:bg-green-800 shadow-md">
              <Link to="/appointments" className="flex items-center gap-2">
                <Pill size={18} />
                Prendre rendez-vous
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-amber-500 text-amber-700 hover:bg-amber-50">
              <Link to="/about" className="flex items-center gap-2">
                <Sparkles size={18} />
                Découvrir nos services
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
