import { useState } from "react";
import { Link } from "wouter";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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

    } catch {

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
    <footer className="bg-blue-600 text-white overflow-x-hidden">
      {/* Footer Navbar */}
      <div className="border-b border-blue-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center py-6 gap-6">
            

    <footer className="bg-blue-600 text-white w-full overflow-x-hidden">
      {/* Footer Navbar */}
      <div className="border-b border-blue-500">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-6">


            {/* Logo */}
            <Link
              href="/"
              className="text-2xl font-serif font-bold tracking-tight whitespace-nowrap"
            >
              LUXE<span className="text-yellow-300">ESTATE</span>
            </Link>


            {/* Navigation */}

            {/* Navigation Links (Desktop only) */}

            <div className="hidden md:flex items-center space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}

                  className="text-white hover:text-yellow-300 transition-colors font-medium text-xs uppercase tracking-wider whitespace-nowrap"

                  className="hover:text-yellow-300 text-xs uppercase tracking-wider"

                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Newsletter */}
            <form
              onSubmit={handleNewsletterSubmit}

              className="w-full md:w-auto bg-white/10 px-4 py-3 rounded-md"
            >
              <div className="flex flex-col sm:flex-row gap-2 w-full max-w-md">
                <span className="text-sm font-medium sm:self-center">
                  Subscribe Us
                </span>

                <Input
                  type="email"
                  placeholder="Enter Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white text-black placeholder:text-gray-500 border-0 h-9 px-3 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
                  required
                />

                <Button
                  type="submit"
                  disabled={isSubscribing}
                  className="w-full sm:w-auto bg-white text-blue-600 hover:bg-gray-100 h-9 px-4 text-sm"
                >
                  {isSubscribing ? "..." : "Subscribe"}
                </Button>
              </div>

              className="
                w-full md:w-auto
                flex flex-col sm:flex-row
                gap-2
                bg-white/10
                px-3 py-2
                rounded-md
              "
            >
              <span className="text-sm font-medium whitespace-nowrap">
                Subscribe Us
              </span>

              <Input
                type="email"
                placeholder="Enter Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="
                  bg-white text-black
                  placeholder:text-gray-500
                  border-0
                  h-9 px-3 text-sm
                  w-full sm:w-56
                  focus-visible:ring-0
                  focus-visible:ring-offset-0
                "
                required
              />

              <Button
                type="submit"
                disabled={isSubscribing}
                className="
                  bg-white text-blue-600
                  hover:bg-gray-100
                  h-9 px-4 text-sm
                  w-full sm:w-auto
                "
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
          <div>
            <p className="text-gray-200 text-sm leading-relaxed">
              Leading the way in luxury real estate development and architectural consulting. Building the future, today.

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <p className="text-gray-200 text-sm leading-relaxed">
              Leading the way in luxury real estate development and architectural
              consulting. Building the future, today.

            </p>
          </div>

          <div>

            <h4 className="font-bold text-yellow-300 mb-4 uppercase tracking-wider text-sm">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-gray-200">

            <h4 className="font-bold text-yellow-300 mb-4 uppercase text-sm">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">

              <li><a href="/" className="hover:text-yellow-300">Home</a></li>
              <li><a href="/about" className="hover:text-yellow-300">About</a></li>
              <li><a href="#projects" className="hover:text-yellow-300">Projects</a></li>
              <li><a href="#contact" className="hover:text-yellow-300">Contact</a></li>
            </ul>
          </div>

          <div>

            <h4 className="font-bold text-yellow-300 mb-4 uppercase tracking-wider text-sm">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-gray-200">

            <h4 className="font-bold text-yellow-300 mb-4 uppercase text-sm">
              Services
            </h4>
            <ul className="space-y-2 text-sm">

              <li>Architectural Design</li>
              <li>Interior Consulting</li>
              <li>Project Management</li>
              <li>Real Estate Strategy</li>
            </ul>
          </div>

          <div>

            <h4 className="font-bold text-yellow-300 mb-4 uppercase tracking-wider text-sm">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>123 Business Avenue</li>
              <li>Indore, 10001</li>

            <h4 className="font-bold text-yellow-300 mb-4 uppercase text-sm">
              Contact
            </h4>
            <ul className="space-y-2 text-sm">
              <li>123 Business Avenue</li>
              <li>Indore, India</li>

              <li>+1 (555) 123-4567</li>
              <li>hello@luxeestate.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-500 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-200">
          <p>© 2024 LuxeEstate. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-yellow-300">Privacy Policy</a>
            <a href="#" className="hover:text-yellow-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
