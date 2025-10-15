import Layout from "@/components/Layout";
import { useQuery } from "@tanstack/react-query";
import { stocksApi } from "@/lib/api";

export default function StocksPage() {
  const { data } = useQuery({ queryKey: ["stocks"], queryFn: stocksApi.list });
  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Stocks</h1>
        <div className="border rounded">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted">
                <th className="text-left p-2">Nom</th>
                <th className="text-left p-2">SKU</th>
                <th className="text-left p-2">Qté</th>
                <th className="text-left p-2">Seuil</th>
              </tr>
            </thead>
            <tbody>
              {(data || []).map((s: any) => (
                <tr key={s.id} className="border-t">
                  <td className="p-2">{s.name}</td>
                  <td className="p-2">{s.sku}</td>
                  <td className="p-2">{s.quantity}</td>
                  <td className="p-2">{s.threshold}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
