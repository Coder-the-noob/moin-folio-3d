import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, ChevronRight } from "lucide-react";
import coderImg from "@/assets/coder-illustration.png";
import FloatingShapes from "./FloatingShapes";

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const codeLines = [
  'const developer = {',
  '  name: "Moin Matubbar",',
  '  role: "Frontend Developer",',
  '  skills: ["React", "Node.js"],',
  '  passion: "Building UIs",',
  '};',
  '',
  'function buildProject(idea) {',
  '  const code = transform(idea);',
  '  return deploy(code);',
  '}',
  '',
  'export default developer;',
  '',
  '<div className="app">',
  '  <Header />',
  '  <Hero name={dev.name} />',
  '  <Projects />',
  '  <Footer />',
  '</div>',
];

const typingRoles = [
  "Frontend Developer",
  "MERN Stack Developer",
  "React Enthusiast",
  "Problem Solver",
  "CSE Student",
];

function useTypingEffect(words: string[], typingSpeed = 80, deletingSpeed = 50, pauseTime = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && displayed === "") {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(() => {
        setDisplayed(
          isDeleting
            ? currentWord.substring(0, displayed.length - 1)
            : currentWord.substring(0, displayed.length + 1)
        );
      }, isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

  return displayed;
}

export default function HeroSection() {
  const typedText = useTypingEffect(typingRoles);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated gradient bg */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] animate-float-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-primary/5 blur-[100px] animate-float" />

      {/* Animated code background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
        {codeLines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.12, duration: 0.5 }}
            className="font-mono text-[10px] sm:text-xs text-primary/[0.06] dark:text-primary/[0.08] whitespace-nowrap leading-6"
            style={{ paddingLeft: `${(i % 5) * 3 + 2}%`, paddingTop: i === 0 ? '8%' : 0 }}
          >
            {line || '\u00A0'}
          </motion.div>
        ))}
      </div>
      
      <FloatingShapes />

      <div className="section-container relative z-10 flex flex-col-reverse lg:flex-row items-center gap-12 py-24 pt-32">
        {/* Text */}
        <div className="flex-1 text-center lg:text-left">
          <motion.p
            custom={0}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="text-primary font-mono text-sm mb-3 flex items-center gap-2 justify-center lg:justify-start"
          >
            <span className="inline-block w-8 h-px bg-primary" />
            Hello, I'm
          </motion.p>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground mb-4 leading-tight"
          >
            Md. Moin{" "}
            <span className="gradient-text relative">
              Matubbar
              <motion.span
                className="absolute -bottom-2 left-0 h-1 bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1, duration: 0.8 }}
              />
            </span>
          </motion.h1>

          {/* Typing animation subtitle */}
          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="mb-4 h-8 flex items-center justify-center lg:justify-start"
          >
            <span className="font-mono text-lg sm:text-xl text-primary">
              {typedText}
            </span>
            <span className="inline-block w-0.5 h-6 bg-primary ml-0.5 animate-pulse" />
          </motion.div>

          <motion.div
            custom={2.5}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="flex flex-wrap gap-2 justify-center lg:justify-start mb-4"
          >
            {["Frontend Developer", "MERN Stack Developer", "CSE Student"].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs font-medium border border-primary/30 text-primary bg-primary/5"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed"
          >
            A passionate Computer Science student turning design ideas into functional,
            user-friendly web applications. Continuously learning, building, and growing
            step by step.
          </motion.p>

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover-lift"
            >
              View My Projects
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-foreground hover:border-primary hover:text-primary transition-colors backdrop-blur-sm"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="flex gap-3 justify-center lg:justify-start"
          >
            {[
              { icon: Github, href: "https://github.com/Coder-the-noob", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com/in/moin-matubbar", label: "LinkedIn" },
              { icon: Mail, href: "mailto:moinmaubbar6@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="p-3 rounded-xl bg-secondary/50 backdrop-blur-sm text-muted-foreground hover:text-primary hover:bg-primary/10 hover:scale-110 transition-all border border-border/50"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Coder Illustration with code backdrop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
          className="flex-shrink-0"
        >
          <div className="relative group">
            {/* Code snippet behind illustration */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="absolute -inset-4 rounded-2xl glass-card overflow-hidden"
            >
              <div className="p-4 font-mono text-[10px] leading-5 text-primary/20 dark:text-primary/15 select-none">
                {codeLines.slice(0, 12).map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 + i * 0.1 }}
                  >
                    <span className="text-muted-foreground/20 mr-2">{String(i + 1).padStart(2, '0')}</span>
                    {line || '\u00A0'}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Glow */}
            <div className="absolute -inset-8 rounded-3xl bg-primary/10 blur-3xl animate-float-slow group-hover:bg-primary/20 transition-colors duration-500" />
            {/* Coder illustration */}
            <motion.div
              className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 z-10"
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <img
                src={coderImg}
                alt="Animated coder illustration"
                width={768}
                height={768}
                className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
            {/* Status badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.2, type: "spring" }}
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-card border border-border text-xs font-medium text-foreground shadow-lg z-20"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2 animate-pulse" />
              Open to Work
            </motion.div>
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
          <span className="font-mono">scroll down</span>
          <ArrowDown size={14} />
        </div>
      </motion.div>
    </section>
  );
}
