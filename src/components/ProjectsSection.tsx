import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { ExternalLink, Github } from "lucide-react";
import pawmartImg from "@/assets/pawmart.png";
import bloodDonationImg from "@/assets/blood-donation.png";

const projects = [
  {
    title: "Pawmart",
    desc: "A pet shop web application featuring pet adoption, pet services, and a user-friendly platform for all pet-related needs.",
    tech: ["React", "Tailwind CSS", "Firebase"],
    image: pawmartImg,
    live: "https://leafy-meerkat-e3931e.netlify.app/",
    github: "https://github.com/Coder-the-noob/pawMart",
  },
  {
    title: "Blood Donation",
    desc: "A blood donation platform that helps users donate blood and find donors, focusing on social impact and accessibility.",
    tech: ["React", "Node.js", "MongoDB"],
    image: bloodDonationImg,
    live: "https://singular-faloodeh-e8cd62.netlify.app/",
    github: "https://github.com/Coder-the-noob/scic11client",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20">
      <div className="section-container">
        <SectionHeading title="My Projects" subtitle="Real-world applications I've built" />

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-card rounded-xl overflow-hidden hover-lift group"
            >
              {/* Project screenshot */}
              <div className="h-48 overflow-hidden relative">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{project.desc}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 rounded-md bg-secondary text-muted-foreground font-mono">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
                    <ExternalLink size={14} /> Live Demo
                  </a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Github size={14} /> GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
