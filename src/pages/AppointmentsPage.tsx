import Layout from "@/components/Layout";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { appointmentsApi } from "@/lib/api";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AppointmentsPage() {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ["appointments"], queryFn: appointmentsApi.list });
  const [patientId, setPatientId] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const create = useMutation({
    mutationFn: async () => {
      const res = await fetch(`${(import.meta as any).env.VITE_API_BASE_URL}/appointments`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("cda_token")}` },
        body: JSON.stringify({ patientId, doctorId, start, end }),
      });
      if (!res.ok) throw new Error("Erreur création RDV");
      return res.json();
    },
    onSuccess: () => {
      setPatientId(""); setDoctorId(""); setStart(""); setEnd("");
      qc.invalidateQueries({ queryKey: ["appointments"] });
    }
  });

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Rendez-vous</h1>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
          <Input placeholder="Patient ID" value={patientId} onChange={(e) => setPatientId(e.target.value)} />
          <Input placeholder="Médecin ID" value={doctorId} onChange={(e) => setDoctorId(e.target.value)} />
          <Input type="datetime-local" value={start} onChange={(e) => setStart(e.target.value)} />
          <Input type="datetime-local" value={end} onChange={(e) => setEnd(e.target.value)} />
          <Button onClick={() => create.mutate()} disabled={create.isPending}>Ajouter</Button>
        </div>
        <div className="border rounded">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted">
                <th className="text-left p-2">Début</th>
                <th className="text-left p-2">Fin</th>
                <th className="text-left p-2">Patient</th>
                <th className="text-left p-2">Médecin</th>
              </tr>
            </thead>
            <tbody>
              {(data || []).map((a: any) => (
                <tr key={a.id} className="border-t">
                  <td className="p-2">{new Date(a.start).toLocaleString()}</td>
                  <td className="p-2">{new Date(a.end).toLocaleString()}</td>
                  <td className="p-2">{a.patientId}</td>
                  <td className="p-2">{a.doctorId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
