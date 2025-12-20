import { useState } from "react";
import { Switch, Route } from "wouter";
import { Menu } from "lucide-react";

import AdminSidebar from "@/components/AdminSidebar";

/* -------------------- DASHBOARD OVERVIEW -------------------- */
function Overview() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-600 mb-6">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Card title="Total Projects" value="3" />
        <Card title="Happy Clients" value="3" />
        <Card title="Messages" value="0" />
        <Card title="Subscribers" value="0" />
      </div>
    </div>
  );
}

/* -------------------- PROJECTS -------------------- */
function Projects() {
  return (
    <Section title="Manage Projects">
      <p className="text-gray-500">Project management UI goes here.</p>
    </Section>
  );
}

/* -------------------- CLIENTS -------------------- */
function Clients() {
  return (
    <Section title="Manage Clients">
      <p className="text-gray-500">Client management UI goes here.</p>
    </Section>
  );
}

/* -------------------- MESSAGES -------------------- */
function Messages() {
  return (
    <Section title="Contact Messages">
      <p className="text-gray-500">No messages yet.</p>
    </Section>
  );
}

/* -------------------- SUBSCRIBERS -------------------- */
function Subscribers() {
  return (
    <Section title="Newsletter Subscribers">
      <p className="text-gray-500">No subscribers yet.</p>
    </Section>
  );
}

/* -------------------- REUSABLE UI -------------------- */
function Card({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-blue-600">{value}</p>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <>
      <h1 className="text-2xl font-bold text-blue-600 mb-6">{title}</h1>
      <div className="bg-white p-6 rounded-lg shadow">{children}</div>
    </>
  );
}

/* -------------------- MAIN ADMIN -------------------- */
export default function Admin() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Mobile menu button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-blue-600 text-white p-2 rounded-md"
        onClick={() => setSidebarOpen(true)}
      >
        <Menu />
      </button>

      {/* Sidebar */}
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <main className="flex-1 p-6 md:ml-64">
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
