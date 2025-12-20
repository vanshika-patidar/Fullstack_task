import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

export default function ClientCard({ client }) {
  return (
    <Card className="bg-gray-100 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardContent className="pt-8 pb-8 px-6 flex flex-col items-center text-center">
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-yellow-400 p-1 bg-white">
            <img 
              src={client.image} 
              alt={client.name} 
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-blue-600 p-1.5 rounded-full">
            <Quote size={12} fill="currentColor" />
          </div>
        </div>
        
        <blockquote className="mb-6 text-gray-700 italic leading-relaxed">
          "{client.description}"
        </blockquote>
        
        <div>
          <h4 className="font-serif font-bold text-lg text-blue-600">{client.name}</h4>
          <p className="text-sm text-yellow-500 font-medium uppercase tracking-wide">{client.designation}</p>
        </div>
      </CardContent>
    </Card>
  );
}
