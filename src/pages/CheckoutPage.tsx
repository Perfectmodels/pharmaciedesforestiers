
import React, { useState } from "react";
import Layout from "@/components/Layout";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Check, Phone, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const formSchema = z.object({
  fullName: z.string().min(3, "Le nom complet doit contenir au moins 3 caractères"),
  email: z.string().email("Email invalide").optional().or(z.literal("")),
  phone: z.string().min(8, "Le numéro de téléphone doit contenir au moins 8 chiffres"),
  address: z.string().min(10, "L'adresse doit contenir au moins 10 caractères"),
  city: z.string().min(2, "La ville est requise"),
  notes: z.string().optional(),
});

type CheckoutFormValues = z.infer<typeof formSchema>;

const CheckoutPage = () => {
  const { items, totalPrice, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentStep, setPaymentStep] = useState<"details" | "payment" | "confirmation">("details");
  const [orderNumber, setOrderNumber] = useState("");
  const navigate = useNavigate();

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      city: "Libreville",
      notes: "",
    },
  });

  // Rediriger vers la page du panier si le panier est vide et que l'utilisateur n'est pas à l'étape de confirmation
  if (items.length === 0 && paymentStep !== "confirmation") {
    navigate("/cart");
    return null;
  }

  const onSubmitDetails = (values: CheckoutFormValues) => {
    // Passer directement à l'étape de paiement
    setPaymentStep("payment");
  };

  const handlePayment = async () => {
    setIsSubmitting(true);
    
    // Simuler le traitement du paiement
    try {
      // Ceci serait remplacé par une logique réelle de traitement des paiements
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Générer un numéro de commande aléatoire
      const randomOrderNum = `CMD-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
      setOrderNumber(randomOrderNum);
      
      // Vider le panier après une commande réussie
      clearCart();
      
      // Afficher un message de succès et passer à l'étape de confirmation
      toast.success("Paiement effectué avec succès!");
      setPaymentStep("confirmation");
    } catch (error) {
      toast.error("Erreur lors du traitement du paiement. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center mb-8">
          {paymentStep !== "confirmation" && (
            <Button asChild variant="ghost" className="mr-4">
              <Link to="/cart" className="flex items-center">
                <ArrowLeft className="mr-2" size={16} />
                Retour au panier
              </Link>
            </Button>
          )}
          <h1 className="text-3xl font-bold">
            {paymentStep === "details" && "Finaliser votre commande"}
            {paymentStep === "payment" && "Paiement"}
            {paymentStep === "confirmation" && "Confirmation de commande"}
          </h1>
        </div>

        {paymentStep === "details" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">Informations personnelles</h2>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmitDetails)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nom complet</FormLabel>
                            <FormControl>
                              <Input placeholder="Votre nom complet" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Téléphone</FormLabel>
                            <FormControl>
                              <Input placeholder="074XXXXXX" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email (optionnel)</FormLabel>
                          <FormControl>
                            <Input placeholder="votre@email.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Adresse de livraison</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Adresse détaillée pour la livraison" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Ville</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Notes (optionnel)</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Instructions spéciales pour la livraison" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full">Continuer vers le paiement</Button>
                  </form>
                </Form>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                <h2 className="text-xl font-semibold mb-4">Résumé de la commande</h2>
                <div className="space-y-3 mb-6">
                  {items.map(item => (
                    <div key={`checkout-${item.type}-${item.id}`} className="flex justify-between text-sm">
                      <span>
                        {item.name} x {item.quantity}
                      </span>
                      <span>{(item.price * item.quantity).toLocaleString()} FCFA</span>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>{totalPrice.toLocaleString()} FCFA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {paymentStep === "payment" && (
          <div className="max-w-2xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-lg shadow-md p-8"
            >
              <div className="flex items-center justify-center mb-8">
                <div className="h-16 w-16 bg-orange-100 rounded-full flex items-center justify-center">
                  <Phone className="h-8 w-8 text-orange-500" />
                </div>
              </div>

              <h2 className="text-xl font-bold text-center mb-6">Paiement par Airtel Money</h2>
              
              <div className="text-center mb-6">
                <p className="text-2xl font-bold">{totalPrice.toLocaleString()} FCFA</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <div className="flex flex-col space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Numéro Airtel Money:</span>
                    <span className="font-semibold">074066461</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Nom du bénéficiaire:</span>
                    <span className="font-semibold">Pharmacie des Forestiers</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Montant à payer:</span>
                    <span className="font-semibold">{totalPrice.toLocaleString()} FCFA</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <p className="text-center mb-4">
                  Pour effectuer votre paiement par Airtel Money, veuillez:
                </p>
                <ol className="list-decimal list-inside space-y-2 mb-6 bg-orange-50 p-4 rounded-lg text-gray-700">
                  <li>Composer <span className="font-bold">*150#</span> sur votre téléphone</li>
                  <li>Sélectionner l'option <span className="font-bold">Envoyer de l'argent</span></li>
                  <li>Entrer le numéro <span className="font-bold">074066461</span></li>
                  <li>Entrer le montant: <span className="font-bold">{totalPrice.toLocaleString()} FCFA</span></li>
                  <li>Entrer votre code PIN pour confirmer le paiement</li>
                </ol>
              </div>
              
              <p className="text-center text-gray-500 mb-8">
                Après avoir effectué le paiement, cliquez sur "Confirmer le paiement" ci-dessous.
              </p>
              
              <Button 
                onClick={handlePayment} 
                disabled={isSubmitting}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin inline-block h-4 w-4 mr-2 border-2 border-white border-t-transparent rounded-full"></span>
                    Traitement en cours...
                  </>
                ) : (
                  "Confirmer le paiement"
                )}
              </Button>
              
              <p className="text-center text-sm text-gray-500 mt-4">
                Notre équipe vérifiera votre paiement et préparera votre commande.
              </p>
            </motion.div>
          </div>
        )}

        {paymentStep === "confirmation" && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8"
          >
            <div className="flex justify-center mb-6">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
                <Check className="h-8 w-8 text-green-600" />
              </div>
            </div>
            
            <h2 className="text-2xl font-bold text-center mb-2">Commande confirmée!</h2>
            <p className="text-center text-gray-600 mb-6">
              Merci pour votre commande. Nous l'avons bien reçue et elle est en cours de traitement.
            </p>
            
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <div className="flex flex-col space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Numéro de commande:</span>
                  <span className="font-semibold">{orderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-semibold">{new Date().toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Montant:</span>
                  <span className="font-semibold">{totalPrice.toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Mode de paiement:</span>
                  <span className="font-semibold">Airtel Money</span>
                </div>
              </div>
            </div>
            
            <p className="text-center text-gray-600 mb-6">
              Nous vous contacterons bientôt pour confirmer la livraison de votre commande.
            </p>
            
            <div className="flex justify-center">
              <Button asChild className="bg-amber-600 hover:bg-amber-700">
                <Link to="/">
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Continuer vos achats
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </Layout>
  );
};

export default CheckoutPage;
