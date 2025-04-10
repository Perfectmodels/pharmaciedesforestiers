
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { FileQuestion } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <Layout>
      <PageHeader
        title="404 - Page introuvable"
        align="center"
        bgColor="bg-gray-50"
      >
        <div className="flex flex-col items-center">
          <FileQuestion className="w-20 h-20 text-gray-400 mb-6" />
          <p className="text-xl text-gray-600 mb-8">
            Désolé, la page que vous recherchez n'existe pas.
          </p>
          <Button asChild>
            <Link to="/">Retour à l'accueil</Link>
          </Button>
        </div>
      </PageHeader>
    </Layout>
  );
};

export default NotFound;
