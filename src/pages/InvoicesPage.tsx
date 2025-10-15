import Layout from "@/components/Layout";
import { useQuery } from "@tanstack/react-query";
import { invoicesApi } from "@/lib/api";

export default function InvoicesPage() {
  const { data } = useQuery({ queryKey: ["invoices"], queryFn: invoicesApi.list });
  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Facturation</h1>
        <div className="border rounded">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted">
                <th className="text-left p-2">ID</th>
                <th className="text-left p-2">Montant</th>
                <th className="text-left p-2">Méthode</th>
                <th className="text-left p-2">Payée</th>
              </tr>
            </thead>
            <tbody>
              {(data || []).map((i: any) => (
                <tr key={i.id} className="border-t">
                  <td className="p-2">{i.id}</td>
                  <td className="p-2">{i.totalAmount} XAF</td>
                  <td className="p-2">{i.method}</td>
                  <td className="p-2">{i.paid ? "Oui" : "Non"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
