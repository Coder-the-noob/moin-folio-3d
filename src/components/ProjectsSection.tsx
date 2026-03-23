import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Pawmart",
    desc: "A pet shop web application featuring pet adoption, pet services, and a user-friendly platform for all pet-related needs.",
    tech: ["React", "Tailwind CSS", "Firebase"],
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "Blood Donation",
    desc: "A blood donation platform that helps users donate blood and find donors, focusing on social impact and accessibility.",
    tech: ["React", "Node.js", "MongoDB"],
    color: "from-red-500/20 to-red-500/5",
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
              {/* Gradient banner */}
              <div className={`h-40 bg-gradient-to-br ${project.color} flex items-center justify-center relative`}>
                <div className="absolute inset-0 bg-card/30" />
                <span className="relative text-3xl font-bold text-foreground/80">{project.title}</span>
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
                  <a href="#" className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
                    <ExternalLink size={14} /> Live Demo
                  </a>
                  <a href="#" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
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
