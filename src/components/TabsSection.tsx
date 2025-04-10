
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Pill, Sparkles } from 'lucide-react';

const TabsSection = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;
  
  // Déterminer quelle valeur d'onglet est active
  const activeTab = currentPath === '/pharmacy' ? 'pharmacy' : 
                    currentPath === '/pharmshop' ? 'pharmshop' : 'pharmacy';
  
  // Gérer le changement d'onglet
  const handleTabChange = (value: string) => {
    if (value === 'pharmacy') {
      navigate('/pharmacy');
    } else if (value === 'pharmshop') {
      navigate('/pharmshop');
    }
  };

  return (
    <div className="bg-pharmacy-blue/5 py-6">
      <div className="container mx-auto px-4">
        <div className="flex justify-center">
          <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full max-w-md">
            <TabsList className="grid grid-cols-2 w-full">
              <TabsTrigger value="pharmacy" className="flex items-center gap-2">
                <Pill size={16} />
                <span>Espace Pharmacie</span>
              </TabsTrigger>
              <TabsTrigger value="pharmshop" className="flex items-center gap-2">
                <Sparkles size={16} />
                <span>Espace Pharmshop</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default TabsSection;
