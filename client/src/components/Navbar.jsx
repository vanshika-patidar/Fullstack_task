import { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-blue-600 text-white shadow-lg">

      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        
        {/* Logo */}
        <Link
          href="/"
          onClick={close}
          className="text-2xl font-serif font-bold whitespace-nowrap"
        >
          LUXE<span className="text-yellow-300">ESTATE</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-sm uppercase">
          <a href="/#home" className="hover:text-yellow-300">Home</a>
          <Link href="/about" className="hover:text-yellow-300">About</Link>
          <a href="/#projects" className="hover:text-yellow-300">Projects</a>
          <a href="/#clients" className="hover:text-yellow-300">Clients</a>
          <a href="/#contact" className="hover:text-yellow-300">Contact</a>
          <Link href="/admin" className="hover:text-yellow-300">Admin</Link>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-md hover:bg-blue-500 transition"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-700 px-4 py-4 space-y-3">
          <a
            href="/#home"
            onClick={close}
            className="block py-2 border-b border-white/20"
          >
            Home
          </a>
          <Link
            href="/about"
            onClick={close}
            className="block py-2 border-b border-white/20"
          >
            About
          </Link>
          <a
            href="/#projects"
            onClick={close}
            className="block py-2 border-b border-white/20"
          >
            Projects
          </a>
          <a
            href="/#clients"
            onClick={close}
            className="block py-2 border-b border-white/20"
          >
            Clients
          </a>
          <a
            href="/#contact"
            onClick={close}
            className="block py-2 border-b border-white/20"
          >
            Contact
          </a>
          <Link
            href="/admin"
            onClick={close}
            className="block py-2"
          >
            Admin
          </Link>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4">

        {/* Top Bar */}
        <div className="h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            onClick={close}
            className="text-2xl font-serif font-bold"
          >
            LUXE<span className="text-yellow-300">ESTATE</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 text-sm uppercase">
            <a href="/#home" className="hover:text-yellow-300">Home</a>
            <Link href="/about" className="hover:text-yellow-300">About</Link>
            <a href="/#projects" className="hover:text-yellow-300">Projects</a>
            <a href="/#clients" className="hover:text-yellow-300">Clients</a>
            <a href="/#contact" className="hover:text-yellow-300">Contact</a>
            <Link href="/admin" className="hover:text-yellow-300">Admin</Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-blue-700 rounded-md mt-2 px-4 py-4 space-y-4 text-sm uppercase">
            <a href="/#home" onClick={close} className="block">Home</a>
            <Link href="/about" onClick={close} className="block">About</Link>
            <a href="/#projects" onClick={close} className="block">Projects</a>
            <a href="/#clients" onClick={close} className="block">Clients</a>
            <a href="/#contact" onClick={close} className="block">Contact</a>

            <div className="border-t border-blue-500 pt-4">
              <Link
                href="/admin"
                onClick={close}
                className="block text-yellow-300 font-semibold"
              >
                Admin
              </Link>
            </div>
          </div>
        )}

      </div>

    </nav>
  );
}
