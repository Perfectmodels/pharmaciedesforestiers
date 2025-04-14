
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FileUp, FileText } from "lucide-react";
import { toast } from "sonner";

const PrescriptionUpload: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      toast.error("Veuillez sélectionner un fichier d'ordonnance");
      return;
    }

    setLoading(true);
    
    // Simuler un chargement pour la démonstration
    setTimeout(() => {
      toast.success("Votre ordonnance a été soumise avec succès");
      setLoading(false);
      setFile(null);
      setNotes("");
    }, 1500);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Soumettre une ordonnance</CardTitle>
        <CardDescription>
          Téléchargez une photo ou un scan de votre ordonnance pour traitement
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="prescription-file">Fichier d'ordonnance</Label>
            <div className="grid w-full items-center gap-1.5">
              <div className="border-2 border-dashed border-green-200 bg-green-50 rounded-lg p-8 text-center cursor-pointer hover:border-green-300 transition-colors">
                <input
                  id="prescription-file"
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <label htmlFor="prescription-file" className="cursor-pointer flex flex-col items-center gap-2">
                  {file ? (
                    <>
                      <FileText className="h-10 w-10 text-green-600" />
                      <span className="text-sm font-medium">{file.name}</span>
                      <span className="text-xs text-green-600">Cliquez pour changer de fichier</span>
                    </>
                  ) : (
                    <>
                      <FileUp className="h-10 w-10 text-green-600" />
                      <span className="text-sm font-medium">Cliquez pour télécharger votre ordonnance</span>
                      <span className="text-xs text-green-600">Formats acceptés: JPG, PNG, PDF</span>
                    </>
                  )}
                </label>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="notes">Instructions ou notes (optionnel)</Label>
            <Textarea
              id="notes"
              placeholder="Ajoutez des instructions spéciales pour votre pharmacien..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="min-h-[100px]"
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-green-600 hover:bg-green-700" 
            disabled={!file || loading}
          >
            {loading ? "Envoi en cours..." : "Soumettre l'ordonnance"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="text-xs text-muted-foreground flex flex-col items-start">
        <p>Votre ordonnance sera traitée de manière confidentielle et sécurisée.</p>
        <p>Vous serez notifié par email lorsque votre ordonnance sera prête.</p>
      </CardFooter>
    </Card>
  );
};

export default PrescriptionUpload;
