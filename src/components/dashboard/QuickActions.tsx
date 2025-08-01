import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, FileText, Star } from "lucide-react";

interface QuickActionsProps {
  onNewRequest: () => void;
  onViewRequests: () => void;
  onViewReviews: () => void;
}

export function QuickActions({ onNewRequest, onViewRequests, onViewReviews }: QuickActionsProps) {
  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="text-lg">Ações Rápidas</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button 
          variant="cta" 
          size="xl" 
          className="w-full"
          onClick={onNewRequest}
        >
          <Plus className="h-5 w-5 mr-2" />
          Solicitar um Novo Serviço
        </Button>
        
        <div className="grid grid-cols-1 gap-2">
          <Button 
            variant="outline" 
            className="justify-start"
            onClick={onViewRequests}
          >
            <FileText className="h-4 w-4 mr-2" />
            Ver Minhas Solicitações
          </Button>
          
          <Button 
            variant="outline" 
            className="justify-start"
            onClick={onViewReviews}
          >
            <Star className="h-4 w-4 mr-2" />
            Minhas Avaliações Pendentes
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}