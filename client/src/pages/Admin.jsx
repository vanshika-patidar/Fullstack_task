import { useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { Menu } from "lucide-react";
import AdminSidebar from "@/components/AdminSidebar";

/* ---------------- DASHBOARD ---------------- */
function Overview() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-600 mb-6">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {[
          { label: "Total Projects", value: 3 },
          { label: "Happy Clients", value: 3 },
          { label: "Messages", value: 0 },
          { label: "Subscribers", value: 0 },
        ].map((item) => (
          <div key={item.label} className="bg-white p-6 rounded-lg shadow">
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className="text-2xl font-bold text-blue-600">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- PLACEHOLDERS (NO NEW FILES) ---------------- */
const Projects = () => <h2 className="text-xl font-bold">Manage Projects</h2>;
const Clients = () => <h2 className="text-xl font-bold">Manage Clients</h2>;
const Messages = () => <h2 className="text-xl font-bold">Contact Messages</h2>;
const Subscribers = () => <h2 className="text-xl font-bold">Newsletter Subscribers</h2>;

export default function Admin() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-gray-100 flex relative">
      {/* Mobile Menu Button */}
      <button
        className="md:hidden fixed top-3 left-4 z-50 bg-blue-600 text-white p-2 rounded-md"
        onClick={() => setSidebarOpen(true)}
      >
        <Menu />
      </button>

      {/* Sidebar */}
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 p-6 pt-16 md:pt-6 md:ml-64">

        <Switch>
          <Route path="/admin" component={Overview} />
          <Route path="/admin/projects" component={Projects} />
          <Route path="/admin/clients" component={Clients} />
          <Route path="/admin/messages" component={Messages} />
          <Route path="/admin/subscribers" component={Subscribers} />
        </Switch>
      </main>
    </div>
  );
}
