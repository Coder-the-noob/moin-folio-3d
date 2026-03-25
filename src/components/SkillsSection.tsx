import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

interface SkillNode {
  id: string;
  name: string;
  level: number;
  color: string;
  icon: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  img?: HTMLImageElement;
}

interface Edge {
  from: number;
  to: number;
}

const skillsData = [
  { name: "HTML", level: 90, color: "#E44D26", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS", level: 85, color: "#264DE4", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", level: 75, color: "#F7DF1E", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "Tailwind", level: 85, color: "#38BDF8", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "React", level: 70, color: "#61DAFB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Node.js", level: 50, color: "#68A063", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Firebase", level: 55, color: "#FFCA28", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
  { name: "C", level: 65, color: "#5C6BC0", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
  { name: "C++", level: 60, color: "#7E57C2", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
  { name: "Java", level: 55, color: "#F44336", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "MongoDB", level: 50, color: "#4CAF50", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "GitHub", level: 70, color: "#9E9E9E", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Git", level: 70, color: "#F4511E", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "npm", level: 65, color: "#CB3837", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg" },
  { name: "Postman", level: 60, color: "#FF6C37", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
  { name: "Vite", level: 70, color: "#646CFF", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" },
];

const edges: Edge[] = [
  [0, 1], [0, 2], [1, 3], [2, 4], [2, 5], [3, 4],
  [4, 5], [5, 6], [5, 10], [7, 8], [8, 9],
  [2, 7], [4, 6], [11, 12], [12, 13], [2, 13],
  [0, 3], [4, 11], [6, 10], [1, 2], [9, 5],
  [4, 15], [3, 15], [2, 15], [14, 5], [14, 4], [13, 15],
].map(([from, to]) => ({ from, to }));

export default function SkillsSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<SkillNode[]>([]);
  const dragRef = useRef<{ index: number; offsetX: number; offsetY: number } | null>(null);
  const animRef = useRef<number>(0);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const [isVisible, setIsVisible] = useState(false);
  const imagesLoadedRef = useRef(false);

  const initNodes = useCallback((w: number, h: number) => {
    const centerX = w / 2;
    const centerY = h / 2;
    const radiusSpread = Math.min(w, h) * 0.35;

    nodesRef.current = skillsData.map((skill, i) => {
      const angle = (i / skillsData.length) * Math.PI * 2 - Math.PI / 2;
      const r = radiusSpread * (0.6 + Math.random() * 0.4);
      const node: SkillNode = {
        id: skill.name,
        name: skill.name,
        level: skill.level,
        color: skill.color,
        icon: skill.icon,
        x: centerX + Math.cos(angle) * r,
        y: centerY + Math.sin(angle) * r,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: 22 + skill.level * 0.18,
      };

      // Load icon image
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = skill.icon;
      img.onload = () => {
        node.img = img;
      };

      return node;
    });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (nodesRef.current.length === 0) {
        initNodes(rect.width, rect.height);
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const getCanvasPos = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = "touches" in e ? e.touches[0]?.clientX ?? 0 : e.clientX;
      const clientY = "touches" in e ? e.touches[0]?.clientY ?? 0 : e.clientY;
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const onDown = (e: MouseEvent | TouchEvent) => {
      const pos = getCanvasPos(e);
      for (let i = nodesRef.current.length - 1; i >= 0; i--) {
        const n = nodesRef.current[i];
        const dx = pos.x - n.x;
        const dy = pos.y - n.y;
        if (dx * dx + dy * dy < n.radius * n.radius) {
          dragRef.current = { index: i, offsetX: dx, offsetY: dy };
          e.preventDefault();
          break;
        }
      }
    };

    const onMove = (e: MouseEvent | TouchEvent) => {
      const pos = getCanvasPos(e);
      mouseRef.current = pos;
      if (dragRef.current) {
        const n = nodesRef.current[dragRef.current.index];
        n.x = pos.x - dragRef.current.offsetX;
        n.y = pos.y - dragRef.current.offsetY;
        n.vx = 0;
        n.vy = 0;
        e.preventDefault();
      }
    };

    const onUp = () => { dragRef.current = null; };

    canvas.addEventListener("mousedown", onDown);
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseup", onUp);
    canvas.addEventListener("mouseleave", onUp);
    canvas.addEventListener("touchstart", onDown, { passive: false });
    canvas.addEventListener("touchmove", onMove, { passive: false });
    canvas.addEventListener("touchend", onUp);

    const draw = () => {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      const nodes = nodesRef.current;
      const time = Date.now() * 0.001;

      // Physics
      for (const n of nodes) {
        if (dragRef.current && nodes[dragRef.current.index] === n) continue;
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < n.radius + 10) { n.x = n.radius + 10; n.vx *= -0.5; }
        if (n.x > w - n.radius - 10) { n.x = w - n.radius - 10; n.vx *= -0.5; }
        if (n.y < n.radius + 10) { n.y = n.radius + 10; n.vy *= -0.5; }
        if (n.y > h - n.radius - 10) { n.y = h - n.radius - 10; n.vy *= -0.5; }
        n.vx *= 0.995;
        n.vy *= 0.995;
        n.vx += (Math.random() - 0.5) * 0.02;
        n.vy += (Math.random() - 0.5) * 0.02;
      }

      // Repulsion
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = b.x - a.x, dy = b.y - a.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const minDist = a.radius + b.radius + 20;
          if (dist < minDist && dist > 0) {
            const force = (minDist - dist) * 0.01;
            const fx = (dx / dist) * force, fy = (dy / dist) * force;
            if (!dragRef.current || dragRef.current.index !== i) { a.vx -= fx; a.vy -= fy; }
            if (!dragRef.current || dragRef.current.index !== j) { b.vx += fx; b.vy += fy; }
          }
        }
      }

      // Edge springs
      for (const edge of edges) {
        const a = nodes[edge.from], b = nodes[edge.to];
        if (!a || !b) continue;
        const dx = b.x - a.x, dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const targetDist = 130;
        if (dist > 0) {
          const force = (dist - targetDist) * 0.0005;
          const fx = (dx / dist) * force, fy = (dy / dist) * force;
          if (!dragRef.current || dragRef.current.index !== edge.from) { a.vx += fx; a.vy += fy; }
          if (!dragRef.current || dragRef.current.index !== edge.to) { b.vx -= fx; b.vy -= fy; }
        }
      }

      // Draw edges with animated gradient
      for (const edge of edges) {
        const a = nodes[edge.from], b = nodes[edge.to];
        if (!a || !b) continue;
        const dx = b.x - a.x, dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const opacity = Math.max(0, 1 - dist / 350) * 0.35;

        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, a.color + Math.round(opacity * 255).toString(16).padStart(2, '0'));
        grad.addColorStop(1, b.color + Math.round(opacity * 255).toString(16).padStart(2, '0'));

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Animated pulse dot
        const t = ((time * 0.4 + edge.from * 0.3) % 1);
        const px = a.x + (b.x - a.x) * t;
        const py = a.y + (b.y - a.y) * t;
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 1.5})`;
        ctx.fill();
      }

      // Mouse proximity glow lines
      const mx = mouseRef.current.x, my = mouseRef.current.y;
      for (const n of nodes) {
        const dx = mx - n.x, dy = my - n.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150 && dist > n.radius) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mx, my);
          ctx.strokeStyle = `${n.color}44`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Draw nodes
      for (const n of nodes) {
        // Outer glow
        const glow = ctx.createRadialGradient(n.x, n.y, n.radius * 0.5, n.x, n.y, n.radius * 2.5);
        glow.addColorStop(0, `${n.color}30`);
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.fillRect(n.x - n.radius * 2.5, n.y - n.radius * 2.5, n.radius * 5, n.radius * 5);

        // Circle background
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        const bg = ctx.createRadialGradient(n.x - n.radius * 0.3, n.y - n.radius * 0.3, 0, n.x, n.y, n.radius);
        bg.addColorStop(0, "rgba(30, 30, 40, 0.9)");
        bg.addColorStop(1, "rgba(20, 20, 30, 0.95)");
        ctx.fillStyle = bg;
        ctx.fill();

        // Colored border
        ctx.strokeStyle = n.color;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Draw icon or fallback text
        if (n.img) {
          const iconSize = n.radius * 1.1;
          ctx.save();
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius - 3, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(n.img, n.x - iconSize / 2, n.y - iconSize / 2, iconSize, iconSize);
          ctx.restore();
        } else {
          ctx.fillStyle = "#fff";
          ctx.font = `bold ${Math.max(9, n.radius * 0.5)}px 'Space Grotesk', sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(n.name, n.x, n.y);
        }

        // Skill name label below node
        ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
        ctx.font = `500 ${Math.max(9, 11)}px 'Space Grotesk', sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(n.name, n.x, n.y + n.radius + 5);
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousedown", onDown);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseup", onUp);
      canvas.removeEventListener("mouseleave", onUp);
      canvas.removeEventListener("touchstart", onDown);
      canvas.removeEventListener("touchmove", onMove);
      canvas.removeEventListener("touchend", onUp);
    };
  }, [isVisible, initNodes]);

  return (
    <section id="skills" className="py-20 overflow-hidden">
      <div className="section-container">
        <SectionHeading title="My Skills" subtitle="Drag the nodes to interact with the skill network" />

        <motion.div
          ref={containerRef}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full mx-auto rounded-2xl border border-border/50 backdrop-blur-sm overflow-hidden"
          style={{ height: "550px", background: "hsl(var(--card) / 0.5)" }}
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          />

          <div className="absolute top-3 left-3 text-xs text-muted-foreground font-mono-code opacity-50">
            {"<skills>"}
          </div>
          <div className="absolute bottom-3 right-3 text-xs text-muted-foreground font-mono-code opacity-50">
            {"</skills>"}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
