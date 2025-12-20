import { useEffect, useState } from "react";
import { Switch, Route } from "wouter";
import AdminSidebar from "@/components/AdminSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { api } from "@/lib/api";
import { Loader2, Upload, X, Menu } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

/* ===================== OVERVIEW ===================== */
function Overview() {
  const [stats, setStats] = useState({
    projects: 0,
    clients: 0,
    contacts: 0,
    subscribers: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const [p, c, co, s] = await Promise.all([
        api.getProjects(),
        api.getClients(),
        api.getContacts(),
        api.getSubscribers(),
      ]);
      setStats({
        projects: p.length,
        clients: c.length,
        contacts: co.length,
        subscribers: s.length,
      });
    };
    fetchStats();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif font-bold text-blue-600 mb-8">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Projects", value: stats.projects },
          { label: "Happy Clients", value: stats.clients },
          { label: "Messages", value: stats.contacts },
          { label: "Subscribers", value: stats.subscribers },
        ].map((stat) => (
          <Card key={stat.label} className="bg-white border-gray-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {stat.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ===================== PROJECTS ===================== */
function ProjectsManager() {
  const [projects, setProjects] = useState([]);
  const { toast } = useToast();
  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    api.getProjects().then(setProjects);
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    const p = await api.addProject({
      ...newProject,
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
    });
    setProjects([...projects, p]);
    setNewProject({ name: "", description: "", image: "" });
    toast({ title: "Project Added" });
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif font-bold text-blue-600 mb-8">
        Manage Projects
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Add New Project</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdd} className="space-y-4">
              <Input
                placeholder="Project Name"
                value={newProject.name}
                onChange={(e) =>
                  setNewProject({ ...newProject, name: e.target.value })
                }
                required
              />
              <Textarea
                placeholder="Description"
                value={newProject.description}
                onChange={(e) =>
                  setNewProject({
                    ...newProject,
                    description: e.target.value,
                  })
                }
                required
              />
              <div className="p-4 border border-dashed rounded text-center text-sm text-gray-500">
                Image Upload
              </div>
              <Button className="w-full">Add Project</Button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Existing Projects</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 max-h-96 overflow-y-auto">
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex items-center space-x-4 border p-4 rounded"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-16 h-16 rounded object-cover"
                />
                <div>
                  <h4 className="font-bold">{p.name}</h4>
                  <p className="text-sm text-gray-600 line-clamp-1">
                    {p.description}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

/* ===================== CLIENTS ===================== */
function ClientsManager() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const [newClient, setNewClient] = useState({
    name: "",
    designation: "",
    description: "",
    image: "",
  });
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    api.getClients().then(setClients);
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
      setNewClient({ ...newClient, image: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const c = await api.addClient(newClient);
      setClients([...clients, c]);
      setNewClient({ name: "", designation: "", description: "", image: "" });
      setImagePreview("");
      toast({ title: "Client Added" });
    } catch {
      toast({ title: "Error", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif font-bold text-blue-600 mb-8">
        Manage Clients
      </h1>

      <form onSubmit={handleAdd} className="space-y-4 max-w-md">
        <div className="border-2 border-dashed p-4 text-center">
          {imagePreview ? (
            <img
              src={imagePreview}
              className="w-32 h-32 mx-auto rounded"
            />
          ) : (
            <label className="cursor-pointer">
              <Upload className="mx-auto mb-2" />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                hidden
              />
            </label>
          )}
        </div>

        <Input
          placeholder="Client Name"
          value={newClient.name}
          onChange={(e) =>
            setNewClient({ ...newClient, name: e.target.value })
          }
          required
        />
        <Input
          placeholder="Designation"
          value={newClient.designation}
          onChange={(e) =>
            setNewClient({ ...newClient, designation: e.target.value })
          }
          required
        />
        <Textarea
          placeholder="Description"
          value={newClient.description}
          onChange={(e) =>
            setNewClient({ ...newClient, description: e.target.value })
          }
          required
        />
        <Button disabled={loading} className="w-full">
          {loading ? "Adding..." : "Add Client"}
        </Button>
      </form>
    </div>
  );
}

/* ===================== MESSAGES ===================== */
function MessagesView() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    api.getContacts().then(setContacts);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif font-bold text-blue-600 mb-8">
        Contact Messages
      </h1>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>City</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {contacts.map((c) => (
            <TableRow key={c.id}>
              <TableCell>{c.fullName}</TableCell>
              <TableCell>{c.email}</TableCell>
              <TableCell>{c.city}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

/* ===================== SUBSCRIBERS ===================== */
function SubscribersView() {
  const [subscribers, setSubscribers] = useState([]);

  useEffect(() => {
    api.getSubscribers().then(setSubscribers);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif font-bold text-blue-600 mb-8">
        Newsletter Subscribers
      </h1>

      <ul className="space-y-2">
        {subscribers.map((s) => (
          <li key={s.id}>{s.email}</li>
        ))}
      </ul>
    </div>
  );
}

/* ===================== MAIN ADMIN ===================== */
export default function Admin() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Mobile toggle ONLY */}
      <button
        className="md:hidden fixed top-4 left-4 z-30 bg-blue-600 text-white p-2 rounded"
        onClick={() => setSidebarOpen(true)}
      >
        <Menu />
      </button>

      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 md:ml-64 pt-16 md:pt-0">
        <Switch>
          <Route path="/admin" component={Overview} />
          <Route path="/admin/projects" component={ProjectsManager} />
          <Route path="/admin/clients" component={ClientsManager} />
          <Route path="/admin/messages" component={MessagesView} />
          <Route path="/admin/subscribers" component={SubscribersView} />
        </Switch>
      </div>
    </div>
  );
}
