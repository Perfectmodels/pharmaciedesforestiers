
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ProductCategory } from "@/types/supabase";
import { motion } from "framer-motion";
import { Pill, Sparkles, Heart } from "lucide-react";
import { useEffect, useRef } from "react";

const Index = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Autoplay the video when component mounts
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("Video autoplay prevented:", error);
      });
    }
  }, []);

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('product_categories')
        .select('*')
        .limit(6);
      
      if (error) throw error;
      return data as ProductCategory[];
    }
  });

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <Layout>
      {/* Hero Section with Video Background */}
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
            src="https://www.facebook.com/share/v/15K743VAN9/"
            poster="https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80"
          >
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

      {/* Categories Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-3xl font-bold mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Nos catégories de produits
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories?.map((category: ProductCategory, index) => (
              <motion.div 
                key={category.id} 
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={`https://placehold.co/800x400/${category.is_pharmacy ? '219653' : 'F59E0B'}/FFFFFF?text=${category.name}`} 
                    alt={category.name} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{category.description}</p>
                  <Button 
                    asChild 
                    variant="outline" 
                    className={`w-full ${category.is_pharmacy ? 'border-green-600 text-green-700 hover:bg-green-50' : 'border-amber-500 text-amber-600 hover:bg-amber-50'}`}
                  >
                    <Link to={category.is_pharmacy ? `/pharmacy` : `/pharmashop`}>
                      Voir les produits
                    </Link>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pharmacist Advice Section */}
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
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
