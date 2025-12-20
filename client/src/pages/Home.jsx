import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import ClientCard from "@/components/ClientCard";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { api } from "@/lib/api";
import { Loader2 } from "lucide-react";

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data only (NO scroll logic here)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsData, clientsData] = await Promise.all([
          api.getProjects(),
          api.getClients(),
        ]);
        setProjects(projectsData);
        setClients(clientsData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-white">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* HOME / HERO */}
        <Hero />

        {/* PROJECTS */}
        <section id="projects" className="py-24 bg-gray-50 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <span className="text-yellow-500 uppercase text-sm">
                Portfolio
              </span>
              <h2 className="text-5xl font-serif font-bold text-blue-600 mt-2">
                Featured Projects
              </h2>
              <div className="h-1 w-20 bg-yellow-400 mx-auto mt-6" />
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* CLIENTS */}
        <section id="clients" className="py-24 bg-white border-y scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <span className="text-yellow-500 uppercase text-sm">
                Testimonials
              </span>
              <h2 className="text-5xl font-serif font-bold text-blue-600 mt-2">
                Happy Clients
              </h2>
              <div className="h-1 w-20 bg-yellow-400 mx-auto mt-6" />
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {clients.map((client) => (
                <ClientCard key={client.id} client={client} />
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-24 bg-gray-50 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-yellow-500 uppercase text-sm">
                  Contact Us
                </span>
                <h2 className="text-5xl font-serif font-bold text-blue-600 mt-2 mb-6">
                  Let's Discuss Your Next Vision
                </h2>
                <p className="text-gray-600 text-lg">
                  Ready to start your project? We are here to help you turn your
                  vision into reality.
                </p>
              </div>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
