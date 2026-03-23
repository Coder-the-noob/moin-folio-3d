import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import profileImg from "@/assets/profile.jpg";
import FloatingShapes from "./FloatingShapes";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <FloatingShapes />
      <div className="section-container relative z-10 flex flex-col-reverse lg:flex-row items-center gap-12 py-24 pt-32">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1 text-center lg:text-left"
        >
          <p className="text-primary font-mono text-sm mb-2">— Hello, I'm</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
            Md. Moin{" "}
            <span className="gradient-text">Matubbar</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-2 font-medium">
            Frontend Developer | MERN Stack Learner | CSE Student
          </p>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0">
            A passionate Computer Science student turning design ideas into functional, user-friendly web applications. Continuously learning, building, and growing step by step.
          </p>

          <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
            <a href="#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover-lift">
              View My Projects
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground hover:border-primary hover:text-primary transition-colors">
              Contact Me
            </a>
          </div>

          <div className="flex gap-4 justify-center lg:justify-start">
            {[
              { icon: Github, href: "#" },
              { icon: Linkedin, href: "#" },
              { icon: Mail, href: "#contact" },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="p-2.5 rounded-lg bg-secondary text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex-shrink-0"
        >
          <div className="relative">
            <div className="absolute -inset-3 rounded-full bg-primary/20 blur-xl animate-float-slow" />
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl">
              <img
                src={profileImg}
                alt="Md. Moin Matubbar - Frontend Developer"
                width={512}
                height={512}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <div className="flex flex-col items-center gap-1 text-xs">
          <span>scroll down</span>
          <ArrowDown size={14} />
        </div>
      </motion.div>
    </section>
  );
}
