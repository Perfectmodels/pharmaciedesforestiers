
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clipboard, CheckCircle2, Truck, Clock, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface PrescriptionItem {
  id: string;
  date: string;
  status: "pending" | "processing" | "ready" | "delivered" | "rejected";
  statusText: string;
  medications: string[];
  estimatedReadyDate?: string;
  notes?: string;
}

const mockPrescriptions: PrescriptionItem[] = [
  {
    id: "ORD-001",
    date: "15 avril 2025",
    status: "ready",
    statusText: "Prête à récupérer",
    medications: ["Doliprane 1000mg", "Amoxicilline 500mg"],
    estimatedReadyDate: "15 avril 2025",
    notes: "Disponible à la pharmacie principale jusqu'au 22 avril"
  },
  {
    id: "ORD-002",
    date: "10 avril 2025",
    status: "processing",
    statusText: "En cours de traitement",
    medications: ["Ventoline 100μg", "Seretide 50μg"],
    estimatedReadyDate: "18 avril 2025"
  },
  {
    id: "ORD-003",
    date: "1 avril 2025",
    status: "delivered",
    statusText: "Délivrée",
    medications: ["Paracétamol 500mg", "Ibuprofène 400mg"],
    estimatedReadyDate: "5 avril 2025"
  }
];

const StatusIcon = ({ status }: { status: PrescriptionItem["status"] }) => {
  switch (status) {
    case "pending":
      return <Clock className="h-5 w-5 text-amber-500" />;
    case "processing":
      return <Clipboard className="h-5 w-5 text-blue-500" />;
    case "ready":
      return <CheckCircle2 className="h-5 w-5 text-green-500" />;
    case "delivered":
      return <Truck className="h-5 w-5 text-green-700" />;
    case "rejected":
      return <AlertCircle className="h-5 w-5 text-red-500" />;
    default:
      return <Clock className="h-5 w-5 text-gray-500" />;
  }
};

const StatusBadge = ({ status }: { status: PrescriptionItem["status"] }) => {
  const variants: Record<PrescriptionItem["status"], string> = {
    pending: "bg-amber-100 text-amber-800 hover:bg-amber-100",
    processing: "bg-blue-100 text-blue-800 hover:bg-blue-100",
    ready: "bg-green-100 text-green-800 hover:bg-green-100",
    delivered: "bg-green-200 text-green-900 hover:bg-green-200",
    rejected: "bg-red-100 text-red-800 hover:bg-red-100"
  };
  
  return <Badge className={variants[status]} variant="outline" />;
};

const PrescriptionTracker: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Suivi de vos ordonnances</CardTitle>
        <CardDescription>
          Consultez l'état de traitement de vos ordonnances soumises
        </CardDescription>
      </CardHeader>
      <CardContent>
        {mockPrescriptions.length > 0 ? (
          <div className="space-y-4">
            {mockPrescriptions.map((prescription, index) => (
              <div key={prescription.id} className="rounded-lg border p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-medium flex items-center gap-2">
                      <StatusIcon status={prescription.status} />
                      Ordonnance #{prescription.id}
                    </h3>
                    <p className="text-sm text-muted-foreground">Soumise le {prescription.date}</p>
                  </div>
                  <StatusBadge status={prescription.status} />
                </div>
                
                <div className="mt-3">
                  <p className="text-sm font-medium">Médicaments:</p>
                  <ul className="text-sm ml-5 list-disc">
                    {prescription.medications.map((med, idx) => (
                      <li key={idx}>{med}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    {prescription.status === "delivered" 
                      ? "Délivrée le " 
                      : "Prête le "} 
                    <span className="font-medium text-foreground">
                      {prescription.estimatedReadyDate}
                    </span>
                  </span>
                  <span className="font-medium text-green-700">{prescription.statusText}</span>
                </div>
                
                {prescription.notes && (
                  <div className="mt-2 text-sm italic text-muted-foreground">
                    {prescription.notes}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Clipboard className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
            <h3 className="text-lg font-medium">Aucune ordonnance soumise</h3>
            <p className="text-sm text-muted-foreground">
              Vous n'avez pas encore soumis d'ordonnance à traiter
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PrescriptionTracker;
