import { Link } from "wouter";

export default function Footer() {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "#projects" },
    { name: "Clients", href: "#clients" },
    { name: "Contact", href: "#contact" },
    { name: "Admin", href: "/admin" },
  ];

  return (
    <footer className="bg-blue-600 text-white">
      {/* Navbar Section in Footer */}
      <div className="border-b border-blue-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 flex-wrap gap-4">
            <Link href="/" className="text-2xl font-serif font-bold tracking-tight whitespace-nowrap">
              LUXE<span className="text-yellow-300">ESTATE</span>
            </Link>
            
            <div className="flex items-center space-x-8">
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
