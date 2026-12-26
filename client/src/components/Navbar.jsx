
import { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
      <nav className="fixed top-0 left-0 right-0 w-full max-w-full box-border z-50 bg-blue-600 text-white shadow-lg">      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          onClick={close}
          className="text-xl sm:text-2xl font-serif font-bold shrink-0"
        >
          LUXE<span className="text-yellow-300">ESTATE</span>
        </Link>

        {/* Desktop Menu - Original Design Preserved */}
        <div className="hidden md:flex items-center space-x-8 text-sm uppercase">
          <a href="/#home" className="hover:text-yellow-300">Home</a>
          <Link href="/about" className="hover:text-yellow-300">About</Link>
          <a href="/#projects" className="hover:text-yellow-300">Projects</a>
          <a href="/#clients" className="hover:text-yellow-300">Clients</a>
          <a href="/#contact" className="hover:text-yellow-300">Contact</a>
          <Link href="/admin" className="hover:text-yellow-300">Admin</Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          className="md:hidden ml-auto mr-2 shrink-0 flex items-center justify-center p-2 rounded-md hover:bg-blue-700"        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden w-full bg-blue-700 px-5 py-3 border-t border-blue-500 shadow-lg flex flex-col gap-1">

          <a
            href="/#home"
            onClick={close}
            className="block w-full py-3 px-3 text-sm uppercase hover:bg-blue-600 hover:text-yellow-300 rounded-md"
          >
            Home
          </a>

          <Link
            href="/about"
            onClick={close}
            className="block w-full py-3 px-3 text-sm uppercase hover:bg-blue-600 hover:text-yellow-300 rounded-md"
          >
            About
          </Link>

          <a
            href="/#projects"
            onClick={close}
            className="block w-full py-3 px-3 text-sm uppercase hover:bg-blue-600 hover:text-yellow-300 rounded-md"
          >
            Projects
          </a>

          <a
            href="/#clients"
            onClick={close}
            className="block w-full py-3 px-3 text-sm uppercase hover:bg-blue-600 hover:text-yellow-300 rounded-md"
          >
            Clients
          </a>

          <a
            href="/#contact"
            onClick={close}
            className="block w-full py-3 px-3 text-sm uppercase hover:bg-blue-600 hover:text-yellow-300 rounded-md"
          >
            Contact
          </a>

          <Link
            href="/admin"
            onClick={close}
            className="block w-full py-3 px-3 text-sm uppercase hover:bg-blue-600 hover:text-yellow-300 rounded-md"
          >
            Admin
          </Link>

        </div>
      )}
    </nav>
  );
}
