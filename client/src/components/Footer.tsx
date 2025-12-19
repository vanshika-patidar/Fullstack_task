export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-border/40 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <a href="/" className="text-2xl font-serif font-bold text-primary tracking-tight mb-4 block">
              LUXE<span className="text-secondary">ESTATE</span>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Leading the way in luxury real estate development and architectural consulting. Building the future, today.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-primary mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-secondary transition-colors">Home</a></li>
              <li><a href="#projects" className="hover:text-secondary transition-colors">Projects</a></li>
              <li><a href="#clients" className="hover:text-secondary transition-colors">Clients</a></li>
              <li><a href="#contact" className="hover:text-secondary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-primary mb-4 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-secondary transition-colors">Architectural Design</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Interior Consulting</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Project Management</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Real Estate Strategy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-primary mb-4 uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>123 Business Avenue</li>
              <li>New York, NY 10001</li>
              <li>+1 (555) 123-4567</li>
              <li>hello@luxeestate.com</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© 2024 LuxeEstate. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
