import { Client } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

interface ClientCardProps {
  client: Client;
}

export default function ClientCard({ client }: ClientCardProps) {
  return (
    <Card className="bg-muted/30 border border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardContent className="pt-8 pb-8 px-6 flex flex-col items-center text-center">
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-secondary p-1 bg-background">
            <img 
              src={client.image} 
              alt={client.name} 
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-secondary text-secondary-foreground p-1.5 rounded-full">
            <Quote size={12} fill="currentColor" />
          </div>
        </div>
        
        <blockquote className="mb-6 text-muted-foreground italic leading-relaxed">
          "{client.description}"
        </blockquote>
        
        <div>
          <h4 className="font-serif font-bold text-lg text-primary">{client.name}</h4>
          <p className="text-sm text-secondary font-medium uppercase tracking-wide">{client.designation}</p>
        </div>
      </CardContent>
    </Card>
  );
}
