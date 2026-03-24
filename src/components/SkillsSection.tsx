import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

interface SkillNode {
  id: string;
  name: string;
  level: number;
  color: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

interface Edge {
  from: number;
  to: number;
}

const skillsData = [
  { name: "HTML", level: 90, color: "#E44D26" },
  { name: "CSS", level: 85, color: "#264DE4" },
  { name: "JavaScript", level: 75, color: "#F7DF1E" },
  { name: "Tailwind", level: 85, color: "#38BDF8" },
  { name: "React", level: 70, color: "#61DAFB" },
  { name: "Node.js", level: 50, color: "#68A063" },
  { name: "Firebase", level: 55, color: "#FFCA28" },
  { name: "C", level: 65, color: "#5C6BC0" },
  { name: "C++", level: 60, color: "#7E57C2" },
  { name: "Java", level: 55, color: "#F44336" },
  { name: "MongoDB", level: 50, color: "#4CAF50" },
  { name: "GitHub", level: 70, color: "#9E9E9E" },
  { name: "Git", level: 70, color: "#F4511E" },
  { name: "npm", level: 65, color: "#CB3837" },
];

// Generate edges connecting related skills
const edges: Edge[] = [
  [0, 1], [0, 2], [1, 3], [2, 4], [2, 5], [3, 4],
  [4, 5], [5, 6], [5, 10], [7, 8], [8, 9],
  [2, 7], [4, 6], [11, 12], [12, 13], [2, 13],
  [0, 3], [4, 11], [6, 10], [1, 2], [9, 5],
].map(([from, to]) => ({ from, to }));

export default function SkillsSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<SkillNode[]>([]);
  const dragRef = useRef<{ index: number; offsetX: number; offsetY: number } | null>(null);
  const animRef = useRef<number>(0);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const [isVisible, setIsVisible] = useState(false);

  const initNodes = useCallback((w: number, h: number) => {
    const centerX = w / 2;
    const centerY = h / 2;
    const radiusSpread = Math.min(w, h) * 0.35;

    nodesRef.current = skillsData.map((skill, i) => {
      const angle = (i / skillsData.length) * Math.PI * 2 - Math.PI / 2;
      const r = radiusSpread * (0.6 + Math.random() * 0.4);
      return {
        id: skill.name,
        name: skill.name,
        level: skill.level,
        color: skill.color,
        x: centerX + Math.cos(angle) * r,
        y: centerY + Math.sin(angle) * r,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: 18 + skill.level * 0.18,
      };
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

      // Physics: gentle floating + boundary
      for (const n of nodes) {
        if (dragRef.current && nodes[dragRef.current.index] === n) continue;

        n.x += n.vx;
        n.y += n.vy;

        // Boundary bounce
        if (n.x < n.radius + 10) { n.x = n.radius + 10; n.vx *= -0.5; }
        if (n.x > w - n.radius - 10) { n.x = w - n.radius - 10; n.vx *= -0.5; }
        if (n.y < n.radius + 10) { n.y = n.radius + 10; n.vy *= -0.5; }
        if (n.y > h - n.radius - 10) { n.y = h - n.radius - 10; n.vy *= -0.5; }

        // Damping + slight random drift
        n.vx *= 0.995;
        n.vy *= 0.995;
        n.vx += (Math.random() - 0.5) * 0.02;
        n.vy += (Math.random() - 0.5) * 0.02;
      }

      // Repulsion between nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = b.x - a.x, dy = b.y - a.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const minDist = a.radius + b.radius + 20;
          if (dist < minDist && dist > 0) {
            const force = (minDist - dist) * 0.01;
            const fx = (dx / dist) * force;
            const fy = (dy / dist) * force;
            if (!dragRef.current || dragRef.current.index !== i) { a.vx -= fx; a.vy -= fy; }
            if (!dragRef.current || dragRef.current.index !== j) { b.vx += fx; b.vy += fy; }
          }
        }
      }

      // Edge spring forces
      for (const edge of edges) {
        const a = nodes[edge.from], b = nodes[edge.to];
        if (!a || !b) continue;
        const dx = b.x - a.x, dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const targetDist = 120;
        if (dist > 0) {
          const force = (dist - targetDist) * 0.0005;
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          if (!dragRef.current || dragRef.current.index !== edge.from) { a.vx += fx; a.vy += fy; }
          if (!dragRef.current || dragRef.current.index !== edge.to) { b.vx -= fx; b.vy -= fy; }
        }
      }

      // Draw edges
      for (const edge of edges) {
        const a = nodes[edge.from], b = nodes[edge.to];
        if (!a || !b) continue;
        const dx = b.x - a.x, dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const opacity = Math.max(0, 1 - dist / 300) * 0.4;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(128, 128, 128, ${opacity})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Animated pulse along edge
        const t = (Date.now() % 3000) / 3000;
        const px = a.x + (b.x - a.x) * t;
        const py = a.y + (b.y - a.y) * t;
        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(128, 128, 128, ${opacity * 0.8})`;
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
          ctx.strokeStyle = `${n.color}33`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Draw nodes
      for (const n of nodes) {
        // Outer glow
        const glow = ctx.createRadialGradient(n.x, n.y, n.radius * 0.5, n.x, n.y, n.radius * 2);
        glow.addColorStop(0, `${n.color}20`);
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.fillRect(n.x - n.radius * 2, n.y - n.radius * 2, n.radius * 4, n.radius * 4);

        // Circle
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        const grad = ctx.createRadialGradient(n.x - n.radius * 0.3, n.y - n.radius * 0.3, 0, n.x, n.y, n.radius);
        grad.addColorStop(0, n.color + "CC");
        grad.addColorStop(1, n.color + "88");
        ctx.fillStyle = grad;
        ctx.fill();

        // Border
        ctx.strokeStyle = n.color;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Inner highlight
        ctx.beginPath();
        ctx.arc(n.x - n.radius * 0.2, n.y - n.radius * 0.25, n.radius * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.25)";
        ctx.fill();

        // Text
        ctx.fillStyle = "#fff";
        ctx.font = `bold ${Math.max(9, n.radius * 0.55)}px 'Space Grotesk', sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(n.name, n.x, n.y);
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
          style={{ height: "500px", background: "hsl(var(--card) / 0.5)" }}
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          />

          {/* Corner decorations */}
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
