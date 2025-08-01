import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star } from "lucide-react";

interface ReviewsProps {
  onPageChange: (page: string) => void;
}

export function Reviews({ onPageChange }: ReviewsProps) {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Avaliações</h1>
        <p className="text-muted-foreground">
          Gerencie suas avaliações e feedback
        </p>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Star className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium mb-2">Sistema de avaliações em desenvolvimento</h3>
          <p className="text-muted-foreground text-center max-w-md">
            Em breve você poderá avaliar os prestadores e visualizar suas avaliações pendentes.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}