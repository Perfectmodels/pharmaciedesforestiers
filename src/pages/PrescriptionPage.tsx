
import React from "react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import PrescriptionTracker from "@/components/prescriptions/PrescriptionTracker";
import PrescriptionUpload from "@/components/prescriptions/PrescriptionUpload";
import PrescriptionRenewal from "@/components/prescriptions/PrescriptionRenewal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, RefreshCw, ClipboardList } from "lucide-react";

const PrescriptionPage: React.FC = () => {
  return (
    <Layout>
      <PageHeader 
        title="Traitement d'Ordonnances"
        description="Soumettez, suivez et renouvelez vos ordonnances facilement"
        className="bg-green-50"
      />
      
      <div className="container max-w-5xl py-8">
        <Tabs defaultValue="upload" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="upload" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Soumettre</span>
            </TabsTrigger>
            <TabsTrigger value="track" className="flex items-center gap-2">
              <ClipboardList className="h-4 w-4" />
              <span className="hidden sm:inline">Suivre</span>
            </TabsTrigger>
            <TabsTrigger value="renew" className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4" />
              <span className="hidden sm:inline">Renouveler</span>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="upload" className="space-y-4">
            <PrescriptionUpload />
          </TabsContent>
          
          <TabsContent value="track" className="space-y-4">
            <PrescriptionTracker />
          </TabsContent>
          
          <TabsContent value="renew" className="space-y-4">
            <PrescriptionRenewal />
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default PrescriptionPage;
