
import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/use-toast";
import { useForm } from "react-hook-form";
import { 
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";

// Define types for our new tables
type PharmacistAdvice = {
  id: string;
  user_id: string | null;
  question: string;
  answer: string | null;
  status: string;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

type Pharmacist = {
  id: string;
  user_id: string;
  name: string;
  qualification: string;
  speciality: string | null;
  image_url: string | null;
  contact_email: string | null;
  created_at: string;
}

const AdvicePage = () => {
  const [submitting, setSubmitting] = useState(false);
  
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      question: ""
    }
  });

  const { data: publicAdvices } = useQuery({
    queryKey: ['public-advices'],
    queryFn: async () => {
      // Work around type issues by using "any" here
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

  const { data: pharmacists } = useQuery({
    queryKey: ['pharmacists'],
    queryFn: async () => {
      // Work around type issues by using "any" here
      const { data, error } = await supabase
        .from('pharmacists')
        .select('*')
        .limit(5);
      
      if (error) throw error;
      return data as Pharmacist[];
    }
  });

  const onSubmit = async (values: any) => {
    setSubmitting(true);
    try {
      const session = await supabase.auth.getSession();
      const user = session?.data?.session?.user;

      // Work around type issues by using "any" here
      await supabase.from('pharmacist_advices').insert({
        user_id: user?.id,
        question: values.question,
        status: 'pending'
      });

      toast({
        title: "Demande envoyée",
        description: "Votre question a été soumise avec succès. Un pharmacien vous répondra dès que possible.",
      });

      form.reset();
    } catch (error) {
      console.error(error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de l'envoi de votre question. Veuillez réessayer.",
        variant: "destructive"
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8 text-center">Conseil de Pharmacien</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulaire de demande */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-6">Posez votre question à un pharmacien</h2>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nom</FormLabel>
                      <FormControl>
                        <Input placeholder="Votre nom" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="Votre email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="question"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Votre question</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Décrivez votre question ou préoccupation de santé en détail..." 
                          rows={5}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button type="submit" disabled={submitting} className="w-full">
                  {submitting ? "Envoi en cours..." : "Envoyer ma question"}
                </Button>
              </form>
            </Form>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-8">
            {/* Nos pharmaciens */}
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
            
            {/* Questions fréquentes */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-4">Questions fréquentes</h3>
              
              <div className="space-y-4">
                <details className="group">
                  <summary className="font-medium cursor-pointer">
                    Quels sont les médicaments pour le rhume sans ordonnance ?
                  </summary>
                  <p className="mt-2 text-gray-600">
                    Plusieurs médicaments sont disponibles sans ordonnance pour soulager les symptômes du rhume, comme les décongestionnants, les antihistaminiques, et les analgésiques. Consultez toujours un pharmacien avant de les prendre.
                  </p>
                </details>
                
                <details className="group">
                  <summary className="font-medium cursor-pointer">
                    Comment soulager naturellement un mal de gorge ?
                  </summary>
                  <p className="mt-2 text-gray-600">
                    Les gargarismes à l'eau salée, le miel avec du citron, et les infusions de thym ou de sauge peuvent aider à soulager un mal de gorge. Buvez beaucoup d'eau et reposez votre voix.
                  </p>
                </details>
                
                <details className="group">
                  <summary className="font-medium cursor-pointer">
                    Puis-je prendre des antibiotiques sans ordonnance ?
                  </summary>
                  <p className="mt-2 text-gray-600">
                    Non, les antibiotiques sont des médicaments délivrés uniquement sur ordonnance médicale. Ils agissent contre les infections bactériennes et non virales, et leur mauvaise utilisation peut entraîner des résistances.
                  </p>
                </details>
              </div>
            </div>
          </div>
        </div>
        
        {/* Questions-réponses publiques */}
        {publicAdvices && publicAdvices.length > 0 && (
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
        )}
      </div>
    </Layout>
  );
};

export default AdvicePage;
