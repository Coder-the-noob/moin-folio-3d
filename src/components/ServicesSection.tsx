import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Monitor, Server, Smartphone } from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Frontend Development",
    desc: "Building responsive, modern, and user-friendly interfaces using HTML, JavaScript, Tailwind CSS, and React.",
  },
  {
    icon: Server,
    title: "MERN Stack Development",
    desc: "Creating web applications with modern tools while growing backend knowledge with Node.js and MongoDB.",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    desc: "Designing websites that work smoothly across desktop, tablet, and mobile devices with pixel-perfect precision.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20">
      <div className="section-container">
        <SectionHeading title="My Services" subtitle="What I can help you build" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {services.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="glass-card rounded-xl p-6 hover-lift group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Icon size={22} className="text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
