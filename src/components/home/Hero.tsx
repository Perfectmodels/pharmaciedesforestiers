
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Pill, Sparkles } from "lucide-react";
import { useRef, useEffect } from "react";

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Autoplay the video when component mounts
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("Video autoplay prevented:", error);
      });
    }
  }, []);

  return (
    <section className="relative h-[80vh] flex items-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video 
          ref={videoRef}
          className="absolute object-cover w-full h-full"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80"
        >
          <source src="https://player.vimeo.com/external/423576083.hd.mp4?s=9bcc9ec0fe4ff62f2d1c447f5fad414eec1124c1&profile_id=175&oauth2_token_id=57447761" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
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
