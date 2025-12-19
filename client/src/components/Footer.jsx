import { useState } from "react";
import { Link } from "wouter";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const { toast } = useToast();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "#projects" },
    { name: "Clients", href: "#clients" },
    { name: "Contact", href: "#contact" },
    { name: "Admin", href: "/admin" },
  ];

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubscribing(true);
    try {
      await api.subscribeNewsletter(email);
      toast({
        title: "Subscribed!",
        description: "Thank you for subscribing.",
      });
      setEmail("");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to subscribe.",
        variant: "destructive",
      });
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <footer className="bg-blue-600 text-white">
      {/* Navbar Section in Footer */}
      <div className="border-b border-blue-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 flex-wrap gap-4">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-2xl font-serif font-bold tracking-tight whitespace-nowrap">
                LUXE<span className="text-yellow-300">ESTATE</span>
              </Link>
              
              <div className="hidden md:flex items-center space-x-6">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-white hover:text-yellow-300 transition-colors font-medium text-sm uppercase tracking-wider"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter Subscribe */}
            <form onSubmit={handleNewsletterSubmit} className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-md">
              <span className="text-sm font-medium whitespace-nowrap">Subscribe Us</span>
              <Input
                type="email"
                placeholder="Enter Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white text-black placeholder:text-gray-500 border-0 h-9 px-3 focus-visible:ring-0 focus-visible:ring-offset-0 min-w-0"
                required
              />
              <Button
                type="submit"
                disabled={isSubscribing}
                className="bg-white text-blue-600 hover:bg-gray-100 h-9 px-6 whitespace-nowrap"
              >
                {isSubscribing ? "..." : "Subscribe"}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <p className="text-gray-200 text-sm leading-relaxed">
              Leading the way in luxury real estate development and architectural consulting. Building the future, today.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-yellow-300 mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li><a href="/" className="hover:text-yellow-300 transition-colors">Home</a></li>
              <li><a href="/about" className="hover:text-yellow-300 transition-colors">About</a></li>
              <li><a href="#projects" className="hover:text-yellow-300 transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-yellow-300 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-yellow-300 mb-4 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li><a href="#" className="hover:text-yellow-300 transition-colors">Architectural Design</a></li>
              <li><a href="#" className="hover:text-yellow-300 transition-colors">Interior Consulting</a></li>
              <li><a href="#" className="hover:text-yellow-300 transition-colors">Project Management</a></li>
              <li><a href="#" className="hover:text-yellow-300 transition-colors">Real Estate Strategy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-yellow-300 mb-4 uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>123 Business Avenue</li>
              <li>New York, NY 10001</li>
              <li>+1 (555) 123-4567</li>
              <li>hello@luxeestate.com</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-blue-500 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-200">
          <p>© 2024 LuxeEstate. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-yellow-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-yellow-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
