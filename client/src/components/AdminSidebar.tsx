import { Link, useLocation } from "wouter";
import { LayoutDashboard, Users, FolderKanban, MessageSquare, Mail, LogOut } from "lucide-react";

export default function AdminSidebar() {
  const [location] = useLocation();

  const links = [
    { name: "Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Projects", href: "/admin/projects", icon: FolderKanban },
    { name: "Clients", href: "/admin/clients", icon: Users },
    { name: "Messages", href: "/admin/messages", icon: MessageSquare },
    { name: "Subscribers", href: "/admin/subscribers", icon: Mail },
  ];

  return (
    <div className="h-screen w-64 bg-primary text-white flex flex-col fixed left-0 top-0 border-r border-white/10">
      <div className="p-6 border-b border-white/10">
        <h2 className="text-xl font-serif font-bold tracking-tight">
          Admin<span className="text-secondary">Panel</span>
        </h2>
      </div>
      
      <div className="flex-1 py-6 px-4 space-y-1">
        {links.map((link) => {
          const isActive = location === link.href;
          return (
            <Link key={link.name} href={link.href}>
              <div className={`flex items-center space-x-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${
                isActive 
                  ? "bg-secondary text-secondary-foreground font-medium" 
                  : "text-gray-300 hover:bg-white/5 hover:text-white"
              }`}>
                <link.icon size={20} />
                <span>{link.name}</span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-white/10">
        <Link href="/">
          <div className="flex items-center space-x-3 px-4 py-3 rounded-lg cursor-pointer text-gray-300 hover:bg-red-500/10 hover:text-red-400 transition-colors">
            <LogOut size={20} />
            <span>Back to Site</span>
          </div>
        </Link>
      </div>
    </div>
  );
}
