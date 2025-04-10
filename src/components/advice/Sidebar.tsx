
import PharmacistsList from "./PharmacistsList";
import FaqSection from "./FaqSection";

const Sidebar = () => {
  return (
    <div className="space-y-8">
      <PharmacistsList />
      <FaqSection />
    </div>
  );
};

export default Sidebar;
