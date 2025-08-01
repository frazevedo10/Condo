import { StatsCard } from "@/components/dashboard/StatsCard";
import { SearchBar } from "@/components/dashboard/SearchBar";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { Clock, CheckCircle, AlertCircle, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-marketplace.jpg";

interface DashboardProps {
  onPageChange: (page: string) => void;
  onSearch: (query: string) => void;
}

export function Dashboard({ onPageChange, onSearch }: DashboardProps) {
  // Mock data - em produção viria de uma API
  const userName = "João Silva";
  const stats = {
    active: 3,
    pending: 2,
    completed: 12,
    rating: 4.8
  };

  return (
    <div className="p-6 space-y-6">
      {/* Hero Section */}
      <div 
        className="relative rounded-xl overflow-hidden shadow-large"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '300px'
        }}
      >
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white p-8">
          <h1 className="text-4xl font-bold mb-4">
            Olá, {userName}! 👋
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Do que você precisa hoje?
          </p>
          
          <div className="w-full max-w-2xl">
            <SearchBar onSearch={onSearch} />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Serviços em Andamento"
          value={stats.active}
          description="Aceitos ou em progresso"
          icon={Clock}
          variant="primary"
          onClick={() => onPageChange('requests')}
        />
        <StatsCard
          title="Aguardando Orçamento"
          value={stats.pending}
          description="Solicitações pendentes"
          icon={AlertCircle}
          variant="warning"
          onClick={() => onPageChange('requests')}
        />
        <StatsCard
          title="Serviços Concluídos"
          value={stats.completed}
          description="Total de serviços finalizados"
          icon={CheckCircle}
          variant="success"
        />
        <StatsCard
          title="Sua Avaliação"
          value={`${stats.rating}⭐`}
          description="Média das suas avaliações"
          icon={TrendingUp}
          variant="default"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <QuickActions
            onNewRequest={() => onPageChange('search')}
            onViewRequests={() => onPageChange('requests')}
            onViewReviews={() => onPageChange('reviews')}
          />
        </div>
        
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <div className="bg-card rounded-lg shadow-soft p-6">
            <h3 className="text-lg font-semibold mb-4">Atividade Recente</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-success" />
                <div>
                  <p className="font-medium">Reparo de vazamento concluído</p>
                  <p className="text-sm text-muted-foreground">Carlos - Encanador • Há 2 dias</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Orçamento recebido - Pintura</p>
                  <p className="text-sm text-muted-foreground">Maria - Pintora • Há 1 dia</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-warning" />
                <div>
                  <p className="font-medium">Aguardando resposta - Limpeza</p>
                  <p className="text-sm text-muted-foreground">Solicitação enviada • Há 3 horas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}