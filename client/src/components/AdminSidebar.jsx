import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  MessageSquare,
  Mail,
  LogOut,
  X,
} from "lucide-react";

export default function AdminSidebar({ isOpen, onClose }) {
  const [location] = useLocation();

  const links = [
    { name: "Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Projects", href: "/admin/projects", icon: FolderKanban },
    { name: "Clients", href: "/admin/clients", icon: Users },
    { name: "Messages", href: "/admin/messages", icon: MessageSquare },
    { name: "Subscribers", href: "/admin/subscribers", icon: Mail },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-screen w-64 bg-blue-900 text-white z-50
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* Header */}
        <div className="p-6 border-b border-blue-700 flex justify-between items-center">
          <h2 className="text-xl font-serif font-bold">
            Admin<span className="text-yellow-300">Panel</span>
          </h2>
          <button className="md:hidden" onClick={onClose}>
            <X />
          </button>
        </div>

        {/* Links */}
        <div className="flex-1 py-6 px-4 space-y-1">
          {links.map((link) => {
            const isActive = location === link.href;
            return (
              <Link key={link.name} href={link.href} onClick={onClose}>
                <div
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg cursor-pointer ${
                    isActive
                      ? "bg-yellow-400 text-blue-900 font-medium"
                      : "text-gray-300 hover:bg-blue-800 hover:text-white"
                  }`}
                >
                  <link.icon size={20} />
                  <span>{link.name}</span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-blue-700">
          <Link href="/" onClick={onClose}>
            <div className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:text-red-400">
              <LogOut size={20} />
              <span>Back to Site</span>
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
}
