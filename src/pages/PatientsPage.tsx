import Layout from "@/components/Layout";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { patientsApi, adminApi } from "@/lib/api";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function PatientsPage() {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ["patients"], queryFn: patientsApi.list });
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const create = useMutation({
    mutationFn: async () => {
      const res = await fetch(`${(import.meta as any).env.VITE_API_BASE_URL}/patients`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("cda_token")}` },
        body: JSON.stringify({ firstName, lastName, email }),
      });
      if (!res.ok) throw new Error("Erreur création patient");
      return res.json();
    },
    onSuccess: () => {
      setFirstName(""); setLastName(""); setEmail("");
      qc.invalidateQueries({ queryKey: ["patients"] });
      qc.invalidateQueries({ queryKey: ["stats"] });
    }
  });

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Patients</h1>
        <div className="flex gap-2">
          <Input placeholder="Prénom" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          <Input placeholder="Nom" value={lastName} onChange={(e) => setLastName(e.target.value)} />
          <Input placeholder="Email (optionnel)" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Button onClick={() => create.mutate()} disabled={create.isPending}>Ajouter</Button>
        </div>
        <div className="border rounded">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted">
                <th className="text-left p-2">Nom</th>
                <th className="text-left p-2">Email</th>
                <th className="text-left p-2">ID</th>
              </tr>
            </thead>
            <tbody>
              {(data || []).map((p: any) => (
                <tr key={p.id} className="border-t">
                  <td className="p-2">{p.user?.lastName || lastName} {p.user?.firstName || firstName}</td>
                  <td className="p-2">{p.user?.email || "-"}</td>
                  <td className="p-2">{p.id}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
