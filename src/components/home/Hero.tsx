
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Pill, Sparkles } from "lucide-react";
import { useRef, useEffect, useState } from "react";

const Hero = () => {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  
  return (
    <section className="relative h-[80vh] flex items-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <iframe 
            src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2FGrandePharmaciedesForestiers%2Fvideos%2F822139786400223%2F&show_text=false&width=560&t=0" 
            width="100%" 
            height="100%" 
            style={{ 
              border: "none", 
              overflow: "hidden", 
              position: "absolute", 
              top: "50%", 
              left: "50%", 
              transform: "translate(-50%, -50%)", 
              minWidth: "100%", 
              minHeight: "100%", 
              objectFit: "cover" 
            }}
            scrolling="no" 
            frameBorder="0" 
            allowFullScreen={true} 
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            title="Vidéo Pharmacie des Forestiers"
            onLoad={() => setIframeLoaded(true)}
          />
          {!iframeLoaded && (
            <div className="absolute inset-0 bg-green-800/20 flex items-center justify-center">
              <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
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
            Pharmacie des Forestiers
          </motion.h1>
          <motion.p 
            className="text-lg text-gray-700 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            Découvrez notre gamme complète de produits pharmaceutiques et de beauté à la Galerie mbolo, Libreville. 
            Nos pharmaciens sont à votre service pour vous conseiller.
          </motion.p>
          <motion.div 
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            <Button asChild size="lg" className="bg-green-700 hover:bg-green-800 shadow-md">
              <Link to="/pharmacy" className="flex items-center gap-2">
                <Pill size={18} />
                Espace Pharmacie
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-amber-500 text-amber-700 hover:bg-amber-50">
              <Link to="/pharmashop" className="flex items-center gap-2">
                <Sparkles size={18} />
                Espace Cosmétique
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
