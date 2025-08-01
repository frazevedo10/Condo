import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, CheckCircle, MapPin } from "lucide-react";

interface ProviderCardProps {
  provider: {
    id: string;
    name: string;
    avatar: string;
    rating: number;
    reviewCount: number;
    verified: boolean;
    services: string[];
    location: string;
    description: string;
  };
  onViewProfile: (id: string) => void;
  onRequestQuote: (id: string) => void;
}

export function ProviderCard({ provider, onViewProfile, onRequestQuote }: ProviderCardProps) {
  return (
    <Card className="hover:shadow-medium transition-all duration-200 hover:scale-[1.02]">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={provider.avatar} alt={provider.name} />
            <AvatarFallback>{provider.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-lg">{provider.name}</h3>
              {provider.verified && (
                <CheckCircle className="h-5 w-5 text-success" />
              )}
            </div>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <span className="font-medium">{provider.rating}</span>
              </div>
              <span className="text-sm text-muted-foreground">
                ({provider.reviewCount} avaliações)
              </span>
            </div>
            
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              {provider.location}
            </div>
            
            <p className="text-sm text-muted-foreground line-clamp-2">
              {provider.description}
            </p>
            
            <div className="flex flex-wrap gap-1">
              {provider.services.slice(0, 3).map((service) => (
                <Badge key={service} variant="secondary">
                  {service}
                </Badge>
              ))}
              {provider.services.length > 3 && (
                <Badge variant="outline">
                  +{provider.services.length - 3} mais
                </Badge>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex gap-2 mt-4">
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => onViewProfile(provider.id)}
          >
            Ver Perfil
          </Button>
          <Button 
            variant="default" 
            className="flex-1"
            onClick={() => onRequestQuote(provider.id)}
          >
            Solicitar Orçamento
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}