import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function ProjectCard({ project }) {
  return (
    <Card className="overflow-hidden border-none shadow-none group bg-transparent">
      <div className="relative overflow-hidden aspect-[4/3] rounded-lg mb-4">
        <img 
          src={project.image} 
          alt={project.name} 
          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
      </div>
      <CardHeader className="p-0 mb-2">
        <CardTitle className="text-2xl font-serif text-blue-600 group-hover:text-yellow-500 transition-colors">
          {project.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 mb-4">
        <CardDescription className="text-gray-600 text-base leading-relaxed">
          {project.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-0">
        <Button variant="link" className="p-0 h-auto text-blue-600 font-medium hover:text-yellow-500 group/btn">
          Read More 
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
        </Button>
      </CardFooter>
    </Card>
  );
}
