
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { 
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";
import { toast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";
import { Checkbox } from "@/components/ui/checkbox";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [session, setSession] = useState(null);
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      rememberMe: false
    }
  });

  useEffect(() => {
    // Vérifier si l'utilisateur est déjà connecté
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      setSession(data.session);
      
      if (data.session) {
        // Rediriger l'utilisateur déjà connecté
        navigate("/");
      }
    };
    
    checkSession();
    
    // S'abonner aux changements d'état d'authentification
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        if (session) {
          navigate("/");
        }
      }
    );
    
    return () => subscription.unsubscribe();
  }, [navigate]);

  const onSubmit = async (values: any) => {
    setLoading(true);
    
    try {
      if (isLogin) {
        // Login
        await login(values.email, values.password, otp || undefined);
        toast({ title: "Connexion réussie", description: "Vous êtes maintenant connecté." });
        
      } else {
        // Signup
        if (values.password !== values.confirmPassword) {
          form.setError("confirmPassword", {
            message: "Les mots de passe ne correspondent pas."
          });
          setLoading(false);
          return;
        }
        
        toast({ title: "Inscription", description: "L'inscription se fait par l'administration." });
      }
    } catch (error: any) {
      console.error("Erreur d'authentification:", error);
      
      // Gestion des erreurs spécifiques
      if (error.code === "user_already_exists") {
        toast({
          title: "Erreur d'inscription",
          description: "Un compte avec cet email existe déjà. Veuillez vous connecter.",
          variant: "destructive"
        });
        setIsLogin(true); // Basculer vers le formulaire de connexion
      } else if (error.code === "invalid_login_credentials") {
        toast({
          title: "Erreur de connexion",
          description: "Email ou mot de passe incorrect. Veuillez réessayer.",
          variant: "destructive"
        });
      } else {
        toast({
          title: "Erreur",
          description: error.message || "Une erreur est survenue. Veuillez réessayer.",
          variant: "destructive"
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold mb-6 text-center">
            {isLogin ? "Connexion" : "Créer un compte"}
          </h1>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input 
                        type="email" 
                        placeholder="votre@email.com" 
                        required 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mot de passe</FormLabel>
                    <FormControl>
                      <Input 
                        type="password" 
                        placeholder="********" 
                        required 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              {!isLogin && (
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirmer le mot de passe</FormLabel>
                      <FormControl>
                        <Input 
                          type="password" 
                          placeholder="********" 
                          required 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
              
              {isLogin && (
                <FormField
                  control={form.control}
                  name="rememberMe"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Se souvenir de moi</FormLabel>
                      </div>
                    </FormItem>
                  )}
                />
              )}
              
              {isLogin && (
                <div className="space-y-2">
                  <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                    </InputOTPGroup>
                    <InputOTPSeparator />
                    <InputOTPGroup>
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                  <p className="text-xs text-muted-foreground">Saisissez votre code 2FA si activé.</p>
                </div>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Chargement..." : isLogin ? "Se connecter" : "S'inscrire"}
              </Button>
            </form>
          </Form>
          
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-primary hover:underline"
            >
              {isLogin 
                ? "Vous n'avez pas de compte ? Inscrivez-vous" 
                : "Vous avez déjà un compte ? Connectez-vous"}
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AuthPage;
