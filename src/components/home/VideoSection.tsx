
import { useState } from "react";
import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface PharmacistVideo {
  id: number;
  title: string;
  thumbnail: string;
  url: string;
  description: string;
}

const VideoSection = () => {
  const [activeVideo, setActiveVideo] = useState<number | null>(null);

  // Présentations de la clinique
  const pharmacistVideos: PharmacistVideo[] = [
    {
      id: 1,
      title: "Conseil sur les médicaments",
      thumbnail: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80",
      url: "https://www.facebook.com/share/v/15K743VAN9/",
      description: "Notre pharmacien explique comment prendre correctement vos médicaments"
    },
    {
      id: 2,
      title: "Service d'ordonnance",
      thumbnail: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      url: "https://www.facebook.com/share/v/15K743VAN9/",
      description: "Suivez notre processus de traitement des ordonnances"
    },
    {
      id: 3,
      title: "Conseils de beauté",
      thumbnail: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80",
      url: "https://www.facebook.com/share/v/15K743VAN9/",
      description: "Découvrez nos conseils pour prendre soin de votre peau"
    }
  ];

  const handleVideoPlay = (id: number) => {
    setActiveVideo(id);
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-3xl font-bold mb-8 text-center text-green-800"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Nos pharmaciens à votre service
        </motion.h2>
        
        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent>
            {pharmacistVideos.map((video, index) => (
              <CarouselItem key={video.id} className="md:basis-1/2 lg:basis-1/3">
                <motion.div 
                  className="p-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <Card className="overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                    <div className="relative aspect-video overflow-hidden bg-black">
                      <img 
                        src={video.thumbnail} 
                        alt={video.title}
                        className="w-full h-full object-cover opacity-90 transition-all duration-300 hover:opacity-70"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full h-16 w-16"
                          onClick={() => handleVideoPlay(video.id)}
                        >
                          <PlayCircle className="h-10 w-10 text-white" />
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="text-lg font-semibold text-green-700">{video.title}</h3>
                      <p className="text-gray-600 mt-2 text-sm">{video.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-0 bg-white/70 backdrop-blur-sm" />
          <CarouselNext className="right-0 bg-white/70 backdrop-blur-sm" />
        </Carousel>
        
        {/* Video Modal */}
        {activeVideo && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setActiveVideo(null)}>
            <div className="relative w-full max-w-4xl aspect-video" onClick={(e) => e.stopPropagation()}>
              <Button 
                variant="ghost" 
                size="icon"
                className="absolute right-0 top-0 -mt-10 -mr-10 bg-white/10 text-white hover:bg-white/20 z-10"
                onClick={() => setActiveVideo(null)}
              >
                X
              </Button>
              <video 
                src={pharmacistVideos.find(v => v.id === activeVideo)?.url} 
                controls 
                autoPlay 
                className="w-full h-full"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default VideoSection;
