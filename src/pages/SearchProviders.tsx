import { useState } from "react";
import { SearchBar } from "@/components/dashboard/SearchBar";
import { ProviderCard } from "@/components/providers/ProviderCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter, Grid, List } from "lucide-react";

interface SearchProvidersProps {
  onPageChange: (page: string) => void;
}

const categories = [
  "Elétrica", "Encanamento", "Pintura", "Limpeza", "Marcenaria", 
  "Ar Condicionado", "Jardinagem", "Mudanças", "Reformas", "Segurança"
];

const mockProviders = [
  {
    id: "1",
    name: "Carlos Silva",
    avatar: "/placeholder.svg",
    rating: 4.8,
    reviewCount: 127,
    verified: true,
    services: ["Encanamento", "Vazamentos", "Instalações"],
    location: "São Paulo, SP",
    description: "Encanador especializado com 15 anos de experiência. Atendimento rápido e preços justos."
  },
  {
    id: "2", 
    name: "Maria Santos",
    avatar: "/placeholder.svg",
    rating: 4.9,
    reviewCount: 93,
    verified: true,
    services: ["Pintura", "Texturas", "Verniz"],
    location: "São Paulo, SP",
    description: "Pintora profissional especializada em ambientes residenciais e comerciais."
  }
];

export function SearchProviders({ onPageChange }: SearchProvidersProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("rating");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Aqui implementaria a busca real
  };

  const handleViewProfile = (id: string) => {
    // Navegar para o perfil do prestador
    console.log("Ver perfil:", id);
  };

  const handleRequestQuote = (id: string) => {
    // Abrir modal de solicitação de orçamento
    console.log("Solicitar orçamento:", id);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Buscar Prestadores</h1>
        <p className="text-muted-foreground">
          Encontre o profissional ideal para o seu projeto
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-card rounded-lg shadow-soft p-6">
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Grid className="h-5 w-5" />
            Categorias Populares
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge 
                key={category} 
                variant="outline" 
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => handleSearch(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filters and Results */}
      <div className="flex flex-col lg:flex-row gap-6">
        <aside className="lg:w-64 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filtros
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Ordenar por</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rating">Melhores Avaliações</SelectItem>
                    <SelectItem value="price">Preço Médio</SelectItem>
                    <SelectItem value="reviews">Mais Serviços</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </aside>

        <main className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <p className="text-muted-foreground">
              {mockProviders.length} prestadores encontrados
            </p>
            <div className="flex gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className={viewMode === "grid" ? "grid gap-6 md:grid-cols-2" : "space-y-4"}>
            {mockProviders.map((provider) => (
              <ProviderCard
                key={provider.id}
                provider={provider}
                onViewProfile={handleViewProfile}
                onRequestQuote={handleRequestQuote}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}