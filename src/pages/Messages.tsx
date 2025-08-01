import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, Clock } from "lucide-react";

interface MessagesProps {
  onPageChange: (page: string) => void;
}

export function Messages({ onPageChange }: MessagesProps) {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Mensagens</h1>
        <p className="text-muted-foreground">
          Converse com os prestadores de serviço
        </p>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <MessageCircle className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium mb-2">Sistema de mensagens em desenvolvimento</h3>
          <p className="text-muted-foreground text-center max-w-md">
            Em breve você poderá conversar diretamente com os prestadores através da plataforma.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}