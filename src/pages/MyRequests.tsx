import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, CheckCircle, XCircle, Calendar, User } from "lucide-react";

interface MyRequestsProps {
  onPageChange: (page: string) => void;
}

const mockRequests = [
  {
    id: "1",
    title: "Conserto de vazamento na pia da cozinha",
    provider: "Carlos Silva",
    status: "em-andamento",
    date: "2024-01-15",
    description: "Vazamento constante na torneira da pia da cozinha",
    budget: "R$ 150,00"
  },
  {
    id: "2",
    title: "Pintura da sala de estar",
    provider: null,
    status: "pendente",
    date: "2024-01-20",
    description: "Pintura completa da sala, incluindo rodapé e detalhes",
    budget: null
  },
  {
    id: "3",
    title: "Instalação de luminária",
    provider: "Ana Costa",
    status: "concluida",
    date: "2024-01-10",
    description: "Instalação de luminária no quarto principal",
    budget: "R$ 80,00"
  }
];

const statusConfig = {
  pendente: { 
    label: "Pendente", 
    variant: "secondary" as const, 
    icon: Clock,
    color: "text-warning"
  },
  aceita: { 
    label: "Aceita", 
    variant: "default" as const, 
    icon: CheckCircle,
    color: "text-primary"
  },
  "em-andamento": { 
    label: "Em Andamento", 
    variant: "default" as const, 
    icon: Clock,
    color: "text-primary"
  },
  concluida: { 
    label: "Concluída", 
    variant: "outline" as const, 
    icon: CheckCircle,
    color: "text-success"
  },
  cancelada: { 
    label: "Cancelada", 
    variant: "destructive" as const, 
    icon: XCircle,
    color: "text-destructive"
  }
};

export function MyRequests({ onPageChange }: MyRequestsProps) {
  const [selectedTab, setSelectedTab] = useState("ativas");

  const filterRequests = (status: string) => {
    switch (status) {
      case "ativas":
        return mockRequests.filter(r => ["pendente", "aceita", "em-andamento"].includes(r.status));
      case "concluidas":
        return mockRequests.filter(r => r.status === "concluida");
      case "canceladas":
        return mockRequests.filter(r => r.status === "cancelada");
      default:
        return mockRequests;
    }
  };

  const RequestCard = ({ request }: { request: typeof mockRequests[0] }) => {
    const status = statusConfig[request.status as keyof typeof statusConfig];
    const StatusIcon = status.icon;

    return (
      <Card className="hover:shadow-medium transition-all duration-200">
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg">{request.title}</CardTitle>
            <Badge variant={status.variant} className="flex items-center gap-1">
              <StatusIcon className="h-3 w-3" />
              {status.label}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">{request.description}</p>
          
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              {new Date(request.date).toLocaleDateString('pt-BR')}
            </div>
            {request.provider && (
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                {request.provider}
              </div>
            )}
          </div>

          {request.budget && (
            <div className="text-lg font-semibold text-primary">
              {request.budget}
            </div>
          )}

          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm">
              Ver Detalhes
            </Button>
            {request.status === "pendente" && (
              <Button variant="destructive" size="sm">
                Cancelar
              </Button>
            )}
            {request.status === "em-andamento" && (
              <>
                <Button variant="default" size="sm">
                  Conversar
                </Button>
                <Button variant="success" size="sm">
                  Marcar como Concluído
                </Button>
              </>
            )}
            {request.status === "concluida" && (
              <Button variant="warning" size="sm">
                Avaliar Prestador
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Minhas Solicitações</h1>
        <p className="text-muted-foreground">
          Gerencie todas as suas solicitações de serviço
        </p>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="ativas">
            Ativas ({filterRequests("ativas").length})
          </TabsTrigger>
          <TabsTrigger value="concluidas">
            Concluídas ({filterRequests("concluidas").length})
          </TabsTrigger>
          <TabsTrigger value="canceladas">
            Canceladas ({filterRequests("canceladas").length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="ativas" className="space-y-4">
          {filterRequests("ativas").map((request) => (
            <RequestCard key={request.id} request={request} />
          ))}
        </TabsContent>

        <TabsContent value="concluidas" className="space-y-4">
          {filterRequests("concluidas").map((request) => (
            <RequestCard key={request.id} request={request} />
          ))}
        </TabsContent>

        <TabsContent value="canceladas" className="space-y-4">
          {filterRequests("canceladas").length > 0 ? (
            filterRequests("canceladas").map((request) => (
              <RequestCard key={request.id} request={request} />
            ))
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <XCircle className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">Nenhuma solicitação cancelada</h3>
                <p className="text-muted-foreground text-center">
                  Você não possui solicitações canceladas no momento.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}