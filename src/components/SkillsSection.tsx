import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const skills = [
  { name: "HTML", level: 90 },
  { name: "JavaScript", level: 75 },
  { name: "Tailwind CSS", level: 85 },
  { name: "React", level: 70 },
  { name: "Node.js", level: 50 },
  { name: "Firebase", level: 55 },
];

const categories = [
  "Frontend Development",
  "Responsive Web Design",
  "UI Implementation",
  "Modern JavaScript",
  "Backend Learning",
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20">
      <div className="section-container">
        <SectionHeading title="My Skills" subtitle="Technologies and tools I work with" />

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Skill bars */}
          <div className="space-y-5">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="flex justify-between mb-1.5">
                  <span className="text-sm font-medium text-foreground">{skill.name}</span>
                  <span className="text-xs text-muted-foreground font-mono">{skill.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full rounded-full bg-primary"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-3 content-start">
            {categories.map((cat, i) => (
              <motion.span
                key={cat}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="px-4 py-2 rounded-lg bg-secondary border border-border text-sm text-foreground font-medium hover:border-primary hover:text-primary transition-colors cursor-default"
              >
                {cat}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
