
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

const PharmacistAdviceSection = () => {
  return (
    <section className="py-20 relative">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage: "url('https://scontent.flbv4-1.fna.fbcdn.net/v/t39.30808-6/472093594_1032651872239737_8499747428788087203_n.png?stp=dst-png_s960x960&_nc_cat=107&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=bySK83webKQQ7kNvwF4s3M8&_nc_oc=Adk20J6eAkQ1M_-EfShpRy7qwz8RuAKw4Mj4lPsnhxiLFb8XqdAkN7dWBq4fTQbR2pw&_nc_zt=23&_nc_ht=scontent.flbv4-1.fna&_nc_gid=QyOQfdGritu_5B4-vBjgKA&oh=00_AfFyZZALfk5grj3xJmw5TI8midOrQAefigynQHdCi52UXA&oe=67FDD7BE')"
        }}
      >
      </div>
      <div className="absolute inset-0 bg-green-900/60 backdrop-blur-sm z-0"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div 
            className="md:w-1/2 bg-white/90 p-8 rounded-lg shadow-xl backdrop-blur-sm"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4 text-green-800">Besoin d'un conseil de pharmacien ?</h2>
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
