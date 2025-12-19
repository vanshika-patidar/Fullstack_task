import { useState } from "react";
import { Link } from "wouter";
import { Menu, X, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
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
    <nav className="fixed w-full z-50 bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24 flex-col md:flex-row gap-4">
          {/* Logo and Links */}
          <div className="flex items-center justify-between w-full md:w-auto">
            <Link href="/" className="text-2xl font-serif font-bold tracking-tight whitespace-nowrap">
              LUXE<span className="text-yellow-300">ESTATE</span>
            </Link>
            
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white hover:text-yellow-300 p-2"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Desktop Navigation & Newsletter */}
          <div className="hidden md:flex items-center space-x-6 flex-1 justify-between">
            <div className="flex items-center space-x-6">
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

            {/* Newsletter Subscribe */}
            <form onSubmit={handleNewsletterSubmit} className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-md">
              <Mail size={18} className="text-yellow-300" />
              <span className="text-sm font-medium whitespace-nowrap">Subscribe Us</span>
              <Input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white text-black placeholder:text-gray-500 border-0 h-8 w-40 focus-visible:ring-0 focus-visible:ring-offset-0"
                required
              />
              <Button
                type="submit"
                disabled={isSubscribing}
                className="bg-white text-blue-600 hover:bg-gray-100 h-8 px-4"
              >
                {isSubscribing ? "..." : "Subscribe"}
              </Button>
            </form>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-blue-700 border-t border-blue-500 pb-4">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-blue-600 hover:text-yellow-300"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2 px-3 py-2">
                <Input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white text-black text-sm h-9 flex-1"
                  required
                />
                <Button
                  type="submit"
                  disabled={isSubscribing}
                  className="bg-white text-blue-600 hover:bg-gray-100 h-9 px-3"
                >
                  {isSubscribing ? "..." : "Sub"}
                </Button>
              </form>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
