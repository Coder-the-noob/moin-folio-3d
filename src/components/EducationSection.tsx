import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { GraduationCap } from "lucide-react";

export default function EducationSection() {
  return (
    <section id="education" className="py-20">
      <div className="section-container">
        <SectionHeading title="My Education" subtitle="Academic background and qualifications" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="relative pl-8 border-l-2 border-primary/30">
            <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
              <GraduationCap size={14} className="text-primary-foreground" />
            </div>
            <div className="glass-card rounded-xl p-6 hover-lift">
              <span className="text-xs font-mono text-primary mb-1 block">Currently Pursuing</span>
              <h3 className="text-xl font-bold text-foreground mb-1">BSc in Computer Science & Engineering</h3>
              <p className="text-muted-foreground font-medium">United International University</p>
              <p className="text-sm text-muted-foreground mt-2">
                Building a strong foundation in algorithms, data structures, and software engineering while pursuing my passion for web development.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
