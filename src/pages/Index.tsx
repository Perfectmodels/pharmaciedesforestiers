
import Layout from "@/components/Layout";
import Hero from "@/components/home/Hero";
import VideoSection from "@/components/home/VideoSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import PharmacistAdviceSection from "@/components/home/PharmacistAdviceSection";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <VideoSection />
      <CategoriesSection />
      <PharmacistAdviceSection />
    </Layout>
  );
};

export default Index;
