import Layout from "@/components/Layout";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { adminApi } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Stat = ({ title, value }: { title: string; value: number }) => (
  <Card className="w-full">
    <CardHeader>
      <CardTitle>{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold">{value}</div>
    </CardContent>
  </Card>
);

export default function DashboardPage() {
  const { user } = useAuth();
  const { data } = useQuery({ queryKey: ["stats"], queryFn: adminApi.stats, enabled: !!user });
  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Tableau de bord</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          <Stat title="Patients" value={data?.patients ?? 0} />
          <Stat title="Rendez-vous" value={data?.appointments ?? 0} />
          <Stat title="Factures" value={data?.invoices ?? 0} />
          <Stat title="Stocks" value={data?.stocks ?? 0} />
        </div>
      </div>
    </Layout>
  );
}
