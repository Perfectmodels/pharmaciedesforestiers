
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Pharmacist } from "@/types/supabase";

const PharmacistsList = () => {
  const { data: pharmacists } = useQuery({
    queryKey: ['pharmacists'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('pharmacists')
        .select('*')
        .limit(5);
      
      if (error) throw error;
      return data as Pharmacist[];
    }
  });

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Nos pharmaciens</h3>
      
      <div className="space-y-4">
        {pharmacists?.map((pharmacist: Pharmacist) => (
          <div key={pharmacist.id} className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              {pharmacist.image_url ? (
                <img 
                  src={pharmacist.image_url} 
                  alt={pharmacist.name} 
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <span className="text-xl font-bold text-primary">
                  {pharmacist.name.charAt(0)}
                </span>
              )}
            </div>
            <div>
              <p className="font-medium">{pharmacist.name}</p>
              <p className="text-sm text-gray-500">{pharmacist.qualification}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PharmacistsList;
