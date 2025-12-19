import { useEffect, useState } from "react";
import { useRoute, Switch, Route } from "wouter";
import AdminSidebar from "@/components/AdminSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { api, Project, Client, Contact, Subscriber } from "@/lib/api";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Dashboard Overview
function Overview() {
  const [stats, setStats] = useState({ projects: 0, clients: 0, contacts: 0, subscribers: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const [p, c, co, s] = await Promise.all([
        api.getProjects(),
        api.getClients(),
        api.getContacts(),
        api.getSubscribers()
      ]);
      setStats({ projects: p.length, clients: c.length, contacts: co.length, subscribers: s.length });
    };
    fetchStats();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif font-bold text-primary mb-8">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Projects", value: stats.projects },
          { label: "Happy Clients", value: stats.clients },
          { label: "Messages", value: stats.contacts },
          { label: "Subscribers", value: stats.subscribers },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Projects Manager
function ProjectsManager() {
  const [projects, setProjects] = useState<Project[]>([]);
  const { toast } = useToast();
  const [newProject, setNewProject] = useState({ name: "", description: "", image: "" });

  useEffect(() => {
    api.getProjects().then(setProjects);
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const p = await api.addProject({ ...newProject, image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80" }); // Mock image for new adds
    setProjects([...projects, p]);
    setNewProject({ name: "", description: "", image: "" });
    toast({ title: "Project Added" });
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif font-bold text-primary mb-8">Manage Projects</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 h-fit">
          <CardHeader>
            <CardTitle>Add New Project</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdd} className="space-y-4">
              <Input 
                placeholder="Project Name" 
                value={newProject.name}
                onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                required
              />
              <Textarea 
                placeholder="Description" 
                value={newProject.description}
                onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                required
              />
              <div className="p-4 border border-dashed rounded text-center text-sm text-muted-foreground">
                Image Upload (Mock)
              </div>
              <Button type="submit" className="w-full">Add Project</Button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Existing Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {projects.map((p) => (
                <div key={p.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                  <img src={p.image} alt={p.name} className="w-16 h-16 object-cover rounded" />
                  <div className="flex-1">
                    <h4 className="font-bold">{p.name}</h4>
                    <p className="text-sm text-muted-foreground line-clamp-1">{p.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Clients Manager
function ClientsManager() {
  const [clients, setClients] = useState<Client[]>([]);
  const { toast } = useToast();
  const [newClient, setNewClient] = useState({ name: "", designation: "", description: "", image: "" });

  useEffect(() => {
    api.getClients().then(setClients);
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const c = await api.addClient({ ...newClient, image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80" });
    setClients([...clients, c]);
    setNewClient({ name: "", designation: "", description: "", image: "" });
    toast({ title: "Client Added" });
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif font-bold text-primary mb-8">Manage Clients</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 h-fit">
          <CardHeader>
            <CardTitle>Add Client</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdd} className="space-y-4">
              <Input 
                placeholder="Name" 
                value={newClient.name}
                onChange={(e) => setNewClient({...newClient, name: e.target.value})}
                required
              />
              <Input 
                placeholder="Designation" 
                value={newClient.designation}
                onChange={(e) => setNewClient({...newClient, designation: e.target.value})}
                required
              />
              <Textarea 
                placeholder="Testimonial" 
                value={newClient.description}
                onChange={(e) => setNewClient({...newClient, description: e.target.value})}
                required
              />
              <Button type="submit" className="w-full">Add Client</Button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Client List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {clients.map((c) => (
                <div key={c.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                  <img src={c.image} alt={c.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold">{c.name}</h4>
                    <p className="text-sm text-muted-foreground">{c.designation}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Messages View
function MessagesView() {
  const [contacts, setContacts] = useState<Contact[]>([]);

  useEffect(() => {
    api.getContacts().then(setContacts);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif font-bold text-primary mb-8">Contact Messages</h1>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Mobile</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contacts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    No messages yet.
                  </TableCell>
                </TableRow>
              ) : (
                contacts.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.fullName}</TableCell>
                    <TableCell>{c.email}</TableCell>
                    <TableCell>{c.mobileNumber}</TableCell>
                    <TableCell>{c.city}</TableCell>
                    <TableCell>{new Date(c.date).toLocaleDateString()}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

// Subscribers View
function SubscribersView() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);

  useEffect(() => {
    api.getSubscribers().then(setSubscribers);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif font-bold text-primary mb-8">Newsletter Subscribers</h1>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Email</TableHead>
                <TableHead>Date Subscribed</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subscribers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={2} className="text-center py-8 text-muted-foreground">
                    No subscribers yet.
                  </TableCell>
                </TableRow>
              ) : (
                subscribers.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium">{s.email}</TableCell>
                    <TableCell>{new Date(s.date).toLocaleDateString()}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

// Main Admin Layout
export default function Admin() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="flex-1 ml-64">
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
