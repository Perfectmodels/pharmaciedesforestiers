
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileRefresh, RefreshCw, CalendarCheck } from "lucide-react";
import { toast } from "sonner";

interface Medication {
  id: string;
  name: string;
  dosage: string;
  lastPrescribed: string;
}

const mockMedications: Medication[] = [
  { id: "med1", name: "Amoxicilline", dosage: "500mg", lastPrescribed: "2 mars 2025" },
  { id: "med2", name: "Ventoline", dosage: "100μg", lastPrescribed: "15 février 2025" },
  { id: "med3", name: "Doliprane", dosage: "1000mg", lastPrescribed: "1 avril 2025" },
];

const PrescriptionRenewal: React.FC = () => {
  const [selectedMedications, setSelectedMedications] = useState<string[]>([]);
  const [deliveryOption, setDeliveryOption] = useState("pickup");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const handleMedicationToggle = (medicationId: string) => {
    setSelectedMedications((current) => 
      current.includes(medicationId)
        ? current.filter(id => id !== medicationId)
        : [...current, medicationId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedMedications.length === 0) {
      toast.error("Veuillez sélectionner au moins un médicament");
      return;
    }

    setLoading(true);
    
    // Simuler un chargement pour la démonstration
    setTimeout(() => {
      toast.success("Votre demande de renouvellement a été soumise avec succès");
      setLoading(false);
      setSelectedMedications([]);
      setNotes("");
    }, 1500);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Renouvellement d'ordonnance</CardTitle>
        <CardDescription>
          Demandez facilement le renouvellement de vos médicaments en cours
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-base">Médicaments à renouveler</Label>
              <Button 
                variant="outline" 
                size="sm" 
                type="button"
                className="text-xs flex items-center gap-1"
                onClick={() => setSelectedMedications(mockMedications.map(med => med.id))}
              >
                <RefreshCw className="h-3 w-3" /> Tout sélectionner
              </Button>
            </div>
            
            {mockMedications.length > 0 ? (
              <div className="space-y-3">
                {mockMedications.map((medication) => (
                  <div 
                    key={medication.id} 
                    className="flex items-center space-x-2 rounded-md border p-3 hover:bg-muted/50"
                  >
                    <Checkbox 
                      id={medication.id} 
                      checked={selectedMedications.includes(medication.id)}
                      onCheckedChange={() => handleMedicationToggle(medication.id)}
                    />
                    <div className="grid gap-1 flex-1">
                      <Label 
                        htmlFor={medication.id} 
                        className="font-medium cursor-pointer"
                      >
                        {medication.name} - {medication.dosage}
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        Dernière prescription: {medication.lastPrescribed}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 border rounded-md">
                <FileRefresh className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  Aucun médicament disponible pour renouvellement
                </p>
              </div>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="delivery">Option de livraison</Label>
            <Select value={deliveryOption} onValueChange={setDeliveryOption}>
              <SelectTrigger>
                <SelectValue placeholder="Choisissez une option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pickup">Récupération en pharmacie</SelectItem>
                <SelectItem value="delivery">Livraison à domicile</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {deliveryOption === "delivery" && (
            <div className="space-y-2">
              <Label htmlFor="address">Adresse de livraison</Label>
              <Input 
                id="address" 
                placeholder="Votre adresse complète" 
              />
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="renewal-notes">Instructions particulières (optionnel)</Label>
            <Textarea
              id="renewal-notes"
              placeholder="Précisez toute information utile pour le pharmacien..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-green-600 hover:bg-green-700" 
            disabled={selectedMedications.length === 0 || loading}
          >
            {loading ? "Envoi en cours..." : "Demander le renouvellement"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-1 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <CalendarCheck className="h-3 w-3" />
          <p>Les demandes de renouvellement sont traitées sous 24-48h ouvrées.</p>
        </div>
        <p>Une notification vous sera envoyée une fois votre demande traitée.</p>
      </CardFooter>
    </Card>
  );
};

export default PrescriptionRenewal;
