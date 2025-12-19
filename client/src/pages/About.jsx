import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">About LuxeEstate</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Leading excellence in luxury real estate development and architectural consulting since 2010.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-serif font-bold text-blue-600 mb-6">Our Story</h2>
                <p className="text-gray-600 text-lg mb-4 leading-relaxed">
                  Founded in 2010, LuxeEstate has been at the forefront of luxury real estate development and architectural design. We believe that every project tells a story and reflects the vision of its client.
                </p>
                <p className="text-gray-600 text-lg mb-4 leading-relaxed">
                  With over a decade of experience, we have successfully delivered more than 150 premium projects across the globe. Our team consists of award-winning architects, engineers, and consultants dedicated to creating timeless spaces.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Our commitment to excellence, innovation, and sustainability has made us the preferred choice for discerning clients who demand nothing but the best.
                </p>
              </div>
              <div className="bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-lg p-1">
                <div className="bg-white rounded-lg p-8 text-center">
                  <div className="text-5xl font-bold text-blue-600 mb-2">150+</div>
                  <p className="text-gray-600 font-medium mb-6">Premium Projects Delivered</p>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <p className="text-3xl font-bold text-yellow-500">50+</p>
                      <p className="text-sm text-gray-600">Awards</p>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-yellow-500">40+</p>
                      <p className="text-sm text-gray-600">Countries</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-serif font-bold text-blue-600 mb-12 text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Excellence",
                  description: "We pursue excellence in every aspect of our work, from design to execution, ensuring that every project exceeds expectations."
                },
                {
                  title: "Innovation",
                  description: "We embrace cutting-edge technologies and creative solutions to solve complex architectural and design challenges."
                },
                {
                  title: "Sustainability",
                  description: "We are committed to sustainable building practices that minimize environmental impact and create spaces for future generations."
                },
                {
                  title: "Integrity",
                  description: "We believe in transparency, honesty, and building lasting relationships with our clients based on trust and accountability."
                },
                {
                  title: "Collaboration",
                  description: "We work closely with our clients, partners, and teams to ensure every project reflects shared vision and goals."
                },
                {
                  title: "Passion",
                  description: "We are passionate about creating beautiful, functional spaces that inspire and enrich the lives of those who use them."
                }
              ].map((value, idx) => (
                <div key={idx} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center mb-4">
                    <span className="text-blue-600 font-bold text-lg">{idx + 1}</span>
                  </div>
                  <h3 className="text-xl font-bold text-blue-600 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-serif font-bold text-blue-600 mb-12 text-center">Our Leadership</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "Michael Johnson", role: "Founder & CEO", image: "👨‍💼" },
                { name: "Sarah Mitchell", role: "Chief Architect", image: "👩‍💼" },
                { name: "David Chen", role: "Head of Development", image: "👨‍💼" }
              ].map((member, idx) => (
                <div key={idx} className="text-center">
                  <div className="bg-gradient-to-br from-blue-400 to-blue-600 w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl">
                    {member.image}
                  </div>
                  <h3 className="text-xl font-bold text-blue-600 mb-1">{member.name}</h3>
                  <p className="text-yellow-500 font-medium">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-serif font-bold text-blue-600 mb-12 text-center">Why Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                "Proven track record with 150+ successfully completed projects",
                "Award-winning team of architects and consultants",
                "State-of-the-art design and construction technologies",
                "Personalized approach to every project",
                "Commitment to timeline and budget adherence",
                "Sustainable and eco-friendly building practices",
                "Global expertise across 40+ countries",
                "24/7 client support and project management"
              ].map((reason, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-md bg-yellow-400 text-blue-600 font-bold">
                    ✓
                  </div>
                  <p className="text-gray-600 text-lg">{reason}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
