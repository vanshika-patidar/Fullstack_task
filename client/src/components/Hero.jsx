import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroBg from "../assets/generated_images/modern_office_building_at_sunset.png";


export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden pt-24"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="block text-yellow-300 font-medium tracking-[0.2em] uppercase mb-4 text-sm md:text-base">
            Premium Real Estate & Consulting
          </span>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Building Dreams, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
              Crafting Reality.
            </span>
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-200 mb-10 font-light leading-relaxed">
            We deliver exceptional architectural solutions and strategic consulting
            for the world's most visionary clients.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="/#projects">
              <Button
                size="lg"
                className="bg-yellow-300 text-blue-600 hover:bg-yellow-400 text-lg px-8 h-12 font-bold"
              >
                View Our Projects
              </Button>
            </a>

            <a href="/#contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 h-12 bg-white/10 backdrop-blur-sm"
              >
                Contact Us
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
