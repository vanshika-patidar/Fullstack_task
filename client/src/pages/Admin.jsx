import { useEffect, useState } from "react";
import { Switch, Route } from "wouter";
import AdminSidebar from "@/components/AdminSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { api } from "@/lib/api";
import { Loader2, Upload, X } from "lucide-react";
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
      <h1 className="text-3xl font-serif font-bold text-blue-600 mb-8">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Projects", value: stats.projects },
          { label: "Happy Clients", value: stats.clients },
          { label: "Messages", value: stats.contacts },
          { label: "Subscribers", value: stats.subscribers },
        ].map((stat) => (
          <Card key={stat.label} className="bg-white border-gray-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Projects Manager
function ProjectsManager() {
  const [projects, setProjects] = useState([]);
  const { toast } = useToast();
  const [newProject, setNewProject] = useState({ name: "", description: "", image: "" });

  useEffect(() => {
    api.getProjects().then(setProjects);
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    const p = await api.addProject({ ...newProject, image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80" });
    setProjects([...projects, p]);
    setNewProject({ name: "", description: "", image: "" });
    toast({ title: "Project Added" });
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif font-bold text-blue-600 mb-8">Manage Projects</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 h-fit bg-white border-gray-200">
          <CardHeader>
            <CardTitle className="text-blue-600">Add New Project</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdd} className="space-y-4">
              <Input 
                placeholder="Project Name" 
                value={newProject.name}
                onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                className="border-gray-200"
                required
              />
              <Textarea 
                placeholder="Description" 
                value={newProject.description}
                onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                className="border-gray-200"
                required
              />
              <div className="p-4 border border-dashed border-gray-300 rounded text-center text-sm text-gray-500">
                Image Upload
              </div>
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">Add Project</Button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 bg-white border-gray-200">
          <CardHeader>
            <CardTitle className="text-blue-600">Existing Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {projects.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No projects yet</p>
              ) : (
                projects.map((p) => (
                  <div key={p.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                    <img src={p.image} alt={p.name} className="w-16 h-16 object-cover rounded" />
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800">{p.name}</h4>
                      <p className="text-sm text-gray-600 line-clamp-1">{p.description}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Clients Manager
function ClientsManager() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const [newClient, setNewClient] = useState({ name: "", designation: "", description: "", image: "" });
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    api.getClients().then(setClients);
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setNewClient({ ...newClient, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newClient.name || !newClient.designation || !newClient.description || !newClient.image) {
      toast({ title: "Error", description: "All fields required", variant: "destructive" });
      return;
    }
    
    setLoading(true);
    try {
      const c = await api.addClient(newClient);
      setClients([...clients, c]);
      setNewClient({ name: "", designation: "", description: "", image: "" });
      setImagePreview("");
      toast({ title: "Client Added Successfully!" });
    } catch (error) {
      toast({ title: "Error", description: "Failed to add client", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif font-bold text-blue-600 mb-8">Manage Clients</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 h-fit bg-white border-gray-200">
          <CardHeader>
            <CardTitle className="text-blue-600">Add New Client</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdd} className="space-y-4">
              {/* Image Upload */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                {imagePreview ? (
                  <div className="relative">
                    <img src={imagePreview} alt="Preview" className="w-32 h-32 object-cover rounded mx-auto" />
                    <button
                      type="button"
                      onClick={() => {
                        setImagePreview("");
                        setNewClient({ ...newClient, image: "" });
                      }}
                      className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer">
                    <div className="flex flex-col items-center">
                      <Upload size={24} className="text-gray-400 mb-2" />
                      <span className="text-sm text-gray-600">Click to upload image</span>
                    </div>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
              
              <Input 
                placeholder="Client Name" 
                value={newClient.name}
                onChange={(e) => setNewClient({...newClient, name: e.target.value})}
                className="border-gray-200"
                required
              />
              <Input 
                placeholder="Designation (e.g., CEO, Founder)" 
                value={newClient.designation}
                onChange={(e) => setNewClient({...newClient, designation: e.target.value})}
                className="border-gray-200"
                required
              />
              <Textarea 
                placeholder="Testimonial / Description" 
                value={newClient.description}
                onChange={(e) => setNewClient({...newClient, description: e.target.value})}
                className="border-gray-200"
                required
              />
              <Button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700">
                {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Adding...</> : "Add Client"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 bg-white border-gray-200">
          <CardHeader>
            <CardTitle className="text-blue-600">Client List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {clients.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No clients yet</p>
              ) : (
                clients.map((c) => (
                  <div key={c.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                    <img src={c.image} alt={c.name} className="w-12 h-12 rounded-full object-cover" />
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800">{c.name}</h4>
                      <p className="text-sm text-gray-600">{c.designation}</p>
                      <p className="text-xs text-gray-500 line-clamp-1 mt-1">"{c.description}"</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Messages View
function MessagesView() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    api.getContacts().then(setContacts);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif font-bold text-blue-600 mb-8">Contact Messages</h1>
      <Card className="bg-white border-gray-200">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50 border-gray-200">
                  <TableHead className="text-gray-700">Name</TableHead>
                  <TableHead className="text-gray-700">Email</TableHead>
                  <TableHead className="text-gray-700">Mobile</TableHead>
                  <TableHead className="text-gray-700">City</TableHead>
                  <TableHead className="text-gray-700">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {contacts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                      No messages yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  contacts.map((c) => (
                    <TableRow key={c.id} className="border-gray-200">
                      <TableCell className="font-medium text-gray-800">{c.fullName}</TableCell>
                      <TableCell className="text-gray-600">{c.email}</TableCell>
                      <TableCell className="text-gray-600">{c.mobileNumber}</TableCell>
                      <TableCell className="text-gray-600">{c.city}</TableCell>
                      <TableCell className="text-gray-600">{new Date(c.date).toLocaleDateString()}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Subscribers View
function SubscribersView() {
  const [subscribers, setSubscribers] = useState([]);

  useEffect(() => {
    api.getSubscribers().then(setSubscribers);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif font-bold text-blue-600 mb-8">Newsletter Subscribers</h1>
      <Card className="bg-white border-gray-200">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50 border-gray-200">
                  <TableHead className="text-gray-700">Email</TableHead>
                  <TableHead className="text-gray-700">Date Subscribed</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subscribers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={2} className="text-center py-8 text-gray-500">
                      No subscribers yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  subscribers.map((s) => (
                    <TableRow key={s.id} className="border-gray-200">
                      <TableCell className="font-medium text-gray-800">{s.email}</TableCell>
                      <TableCell className="text-gray-600">{new Date(s.date).toLocaleDateString()}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Main Admin Layout
export default function Admin() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      <div className="flex-1 min-w-0 ml-0 md:ml-64 pt-16 md:pt-0">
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
