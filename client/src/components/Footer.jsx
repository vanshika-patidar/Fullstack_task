export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <a href="/" className="text-2xl font-serif font-bold text-blue-600 tracking-tight mb-4 block">
              LUXE<span className="text-yellow-400">ESTATE</span>
            </a>
            <p className="text-gray-600 text-sm leading-relaxed">
              Leading the way in luxury real estate development and architectural consulting. Building the future, today.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-blue-600 mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="/" className="hover:text-yellow-500 transition-colors">Home</a></li>
              <li><a href="/about" className="hover:text-yellow-500 transition-colors">About</a></li>
              <li><a href="#projects" className="hover:text-yellow-500 transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-yellow-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-blue-600 mb-4 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Architectural Design</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Interior Consulting</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Project Management</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Real Estate Strategy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-blue-600 mb-4 uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>123 Business Avenue</li>
              <li>New York, NY 10001</li>
              <li>+1 (555) 123-4567</li>
              <li>hello@luxeestate.com</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <p>© 2024 LuxeEstate. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
