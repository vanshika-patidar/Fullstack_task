import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  MessageSquare,
  Mail,
  LogOut,
  Menu,
  X,
} from "lucide-react";

export default function AdminSidebar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Projects", href: "/admin/projects", icon: FolderKanban },
    { name: "Clients", href: "/admin/clients", icon: Users },
    { name: "Messages", href: "/admin/messages", icon: MessageSquare },
    { name: "Subscribers", href: "/admin/subscribers", icon: Mail },
  ];

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 w-full
        h-16 bg-blue-900 text-white flex items-center
        justify-between px-4 z-40">

        <h2 className="text-xl font-bold">
          Admin<span className="text-yellow-300">Panel</span>
        </h2>

        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open admin menu"
          className="p-2 rounded-lg bg-blue-800"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Background Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed left-0 top-0 h-screen w-64
        bg-blue-900 text-white flex flex-col
        border-r border-blue-700 z-50
        transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
      `}>

        {/* Sidebar Header */}
        <div className="p-6 border-b border-blue-700
          flex items-center justify-between">

          <h2 className="text-xl font-serif font-bold">
            Admin<span className="text-yellow-300">Panel</span>
          </h2>

          {/* Close Button - Mobile Only */}
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close admin menu"
            className="md:hidden p-1"
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center space-x-3
                px-4 py-3 rounded-lg transition-colors
                ${
                  location === link.href
                    ? "bg-yellow-400 text-blue-900 font-medium"
                    : "text-gray-300 hover:bg-blue-800"
                }`}
            >
              <link.icon size={20} />
              <span>{link.name}</span>
            </Link>
          ))}
        </div>

        {/* Back to Site */}
        <div className="p-4 border-t border-blue-700">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center space-x-3
              px-4 py-3 rounded-lg text-gray-300
              hover:text-yellow-300"
          >
            <LogOut size={20} />
            <span>Back to Site</span>
          </Link>
        </div>
      </div>
    </>
  );
}