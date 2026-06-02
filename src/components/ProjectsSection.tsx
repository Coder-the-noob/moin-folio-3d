import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { ExternalLink, Github, Star, Lock } from "lucide-react";
import pawmartImg from "@/assets/pawmart.png";
import bloodDonationImg from "@/assets/blood-donation.png";
import ifrsImg from "@/assets/ifrs-applications.jpg.asset.json";

const featuredProject = {
  title: "IFRS Applications Platform",
  type: "Freelance Client Project",
  desc: "Built a full-featured IFRS educational web platform for a client. The platform provides IFRS books, blogs, and educational content. Users can read articles, leave comments and reviews, and view distributor information. The system focuses on structured content delivery and user engagement for finance-related educational materials.",
  features: [
    "IFRS book and content publishing system",
    "Blog section with articles",
    "User comments and reviews",
    "Distributor information page",
    "Responsive design for mobile and desktop",
    "WordPress-based CMS for content management",
  ],
  role: "Full-stack Developer (Team of 2)",
  tech: ["PHP", "MySQL", "WordPress", "HTML", "CSS", "JavaScript"],
  image: ifrsImg.url,
  live: "https://ifrsapplications.com/",
};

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

        {/* Featured project */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-2xl overflow-hidden hover-lift max-w-5xl mx-auto mb-12 grid md:grid-cols-2"
        >
          {/* Image */}
          <div className="relative h-64 md:h-full overflow-hidden group">
            <img
              src={featuredProject.image}
              alt={`${featuredProject.title} preview`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent md:bg-gradient-to-r" />
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/15 text-primary">
                <Star size={12} className="fill-primary" /> Featured
              </span>
              <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground">
                {featuredProject.type}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-foreground mb-3">{featuredProject.title}</h3>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{featuredProject.desc}</p>

            <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 mb-4">
              {featuredProject.features.map((f) => (
                <li key={f} className="text-xs text-muted-foreground flex items-start gap-1.5">
                  <span className="text-primary mt-0.5">▹</span> {f}
                </li>
              ))}
            </ul>

            <p className="text-xs text-muted-foreground mb-4">
              <span className="font-semibold text-foreground">Role:</span> {featuredProject.role}
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {featuredProject.tech.map((t) => (
                <span key={t} className="text-xs px-2 py-1 rounded-md bg-secondary text-muted-foreground font-mono">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={featuredProject.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <ExternalLink size={15} /> Visit Website
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Lock size={13} /> Source code private (client project)
              </span>
            </div>
          </div>
        </motion.div>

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
