import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Code, Lightbulb, Rocket, BookOpen } from "lucide-react";

const aboutDevImg = "https://i.postimg.cc/zGMfZKWS/punk-web1.gif";

const highlights = [
  { icon: Code, label: "Frontend Developer" },
  { icon: Rocket, label: "MERN Stack Developer" },
  { icon: Lightbulb, label: "Problem Solver" },
  { icon: BookOpen, label: "Continuous Learner" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 relative">
      <div className="section-container">
        <SectionHeading title="About Me" subtitle="Get to know who I am and what drives me" />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Developer illustration */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            <div className="relative group">
              <div className="absolute -inset-6 rounded-3xl bg-primary/10 blur-3xl animate-float-slow group-hover:bg-primary/15 transition-colors duration-500" />
              <motion.div
                className="relative"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              >
                <img
                  src={aboutDevImg}
                  alt="Developer coding illustration with tech stack badges"
                  loading="lazy"
                  width={768}
                  height={768}
                  className="w-80 h-80 sm:w-96 sm:h-96 object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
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
