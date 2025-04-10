
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { PharmacistAdvice } from "@/types/supabase";

const PublicAdviceList = () => {
  const { data: publicAdvices } = useQuery({
    queryKey: ['public-advices'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('pharmacist_advices')
        .select('*')
        .eq('is_public', true)
        .eq('status', 'answered')
        .order('created_at', { ascending: false })
        .limit(10);
      
      if (error) throw error;
      return data as PharmacistAdvice[];
    }
  });

  if (!publicAdvices || publicAdvices.length === 0) {
    return null;
  }

  return (
    <div className="mt-16">
      <h2 className="text-2xl font-bold mb-6">Questions et réponses publiques</h2>
      
      <div className="space-y-6">
        {publicAdvices.map((advice: PharmacistAdvice) => (
          <div key={advice.id} className="bg-white p-6 rounded-lg shadow-md">
            <div className="mb-4">
              <h3 className="text-lg font-semibold">Question :</h3>
              <p className="text-gray-700">{advice.question}</p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold">Réponse :</h3>
              <p className="text-gray-700">{advice.answer}</p>
            </div>
            
            <div className="mt-2 text-sm text-gray-500">
              Répondu le {new Date(advice.updated_at).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PublicAdviceList;
