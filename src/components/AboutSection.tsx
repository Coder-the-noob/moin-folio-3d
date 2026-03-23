import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Code, Lightbulb, Rocket, BookOpen } from "lucide-react";

const highlights = [
  { icon: Code, label: "Frontend Developer" },
  { icon: Rocket, label: "MERN Stack Learner" },
  { icon: Lightbulb, label: "Problem Solver" },
  { icon: BookOpen, label: "Continuous Learner" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 relative">
      <div className="section-container">
        <SectionHeading title="About Me" subtitle="Get to know who I am and what drives me" />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 3D-ish visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-2xl bg-card border border-border p-6 flex items-center justify-center relative overflow-hidden">
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-primary/20 rounded-xl rotate-12 animate-float" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary/10 rounded-lg rotate-45 animate-float-slow" />
              <div className="text-center relative z-10">
                <div className="text-6xl font-bold gradient-text mb-2">M</div>
                <p className="text-muted-foreground text-sm font-mono">moin.dev</p>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-muted-foreground mb-4">
              I'm a <strong className="text-foreground">Computer Science student</strong> with a deep passion for web development and solving real-world problems through code. I work with HTML, CSS, JavaScript, React, Tailwind CSS, Node.js, and Firebase.
            </p>
            <p className="text-muted-foreground mb-4">
              I'm exploring frameworks and backend concepts to become a well-rounded developer. I believe in self-improvement, consistent learning, and growth through challenges.
            </p>
            <p className="text-muted-foreground mb-8">
              My goal is to become a skilled developer who creates impactful digital solutions that make a difference.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {highlights.map(({ icon: Icon, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-2 p-3 rounded-lg bg-secondary/50 border border-border"
                >
                  <Icon size={16} className="text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground font-medium">{label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
