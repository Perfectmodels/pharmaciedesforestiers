
import PharmacistsList from "./PharmacistsList";
import FaqSection from "./FaqSection";
import { useIsMobile } from "@/hooks/use-mobile";

const Sidebar = () => {
  const isMobile = useIsMobile();
  
  return (
    <div className={`space-y-4 md:space-y-8 ${isMobile ? "mt-8" : ""}`}>
      <PharmacistsList />
      <FaqSection />
    </div>
  );
};

export default Sidebar;
