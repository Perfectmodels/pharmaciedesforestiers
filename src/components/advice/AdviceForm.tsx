
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";

const AdviceForm = () => {
  const [submitting, setSubmitting] = useState(false);
  
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      question: ""
    }
  });

  const onSubmit = async (values: any) => {
    setSubmitting(true);
    try {
      const session = await supabase.auth.getSession();
      const user = session?.data?.session?.user;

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
    <div className="lg:col-span-2 bg-white p-4 md:p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-6">Posez votre question à un pharmacien</h2>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 md:space-y-6">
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
  );
};

export default AdviceForm;
