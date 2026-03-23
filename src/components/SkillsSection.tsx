import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const skills = [
  { name: "HTML", level: 90, color: "16 90% 55%" },
  { name: "CSS", level: 85, color: "200 80% 50%" },
  { name: "JavaScript", level: 75, color: "50 90% 50%" },
  { name: "Tailwind CSS", level: 85, color: "190 80% 50%" },
  { name: "React", level: 70, color: "200 90% 60%" },
  { name: "Node.js", level: 50, color: "120 50% 45%" },
  { name: "Firebase", level: 55, color: "35 90% 55%" },
  { name: "C", level: 65, color: "220 60% 55%" },
  { name: "C++", level: 60, color: "240 60% 55%" },
  { name: "Java", level: 55, color: "10 70% 50%" },
  { name: "MongoDB", level: 50, color: "140 60% 40%" },
  { name: "GitHub", level: 70, color: "260 10% 50%" },
  { name: "Git", level: 70, color: "15 80% 50%" },
  { name: "npm", level: 65, color: "0 70% 50%" },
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
    <section id="skills" className="py-20 overflow-hidden">
      <div className="section-container">
        <SectionHeading title="My Skills" subtitle="Technologies and tools I work with" />

        {/* Skill Bubbles */}
        <div className="relative flex flex-wrap justify-center gap-4 md:gap-5 max-w-4xl mx-auto mb-12">
          {skills.map((skill, i) => {
            const baseSize = 70 + skill.level * 0.5;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.06,
                  duration: 0.5,
                  type: "spring",
                  stiffness: 200,
                }}
                whileHover={{ scale: 1.15, y: -8 }}
                className="group relative cursor-default"
              >
                <motion.div
                  animate={{
                    y: [0, -6, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 3 + Math.random() * 2,
                    delay: Math.random() * 2,
                    ease: "easeInOut",
                  }}
                  className="relative flex flex-col items-center justify-center rounded-full border border-border/50 backdrop-blur-sm transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-lg"
                  style={{
                    width: `${baseSize}px`,
                    height: `${baseSize}px`,
                    background: `radial-gradient(circle at 30% 30%, hsl(${skill.color} / 0.15), hsl(${skill.color} / 0.05))`,
                    boxShadow: `0 4px 20px hsl(${skill.color} / 0.1)`,
                  }}
                >
                  {/* Inner glow on hover */}
                  <div
                    className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at center, hsl(${skill.color} / 0.2), transparent 70%)`,
                    }}
                  />

                  <span className="text-xs sm:text-sm font-semibold text-foreground relative z-10">
                    {skill.name}
                  </span>
                  <span
                    className="text-[10px] font-mono relative z-10 mt-0.5"
                    style={{ color: `hsl(${skill.color})` }}
                  >
                    {skill.level}%
                  </span>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-3 justify-center max-w-2xl mx-auto">
          {categories.map((cat, i) => (
            <motion.span
              key={cat}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="px-4 py-2 rounded-full bg-secondary/50 backdrop-blur-sm border border-border/50 text-sm text-foreground font-medium hover:border-primary hover:text-primary transition-colors cursor-default"
            >
              {cat}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
