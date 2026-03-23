import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code } from "lucide-react";

export default function SectionTransition() {
  const [active, setActive] = useState(false);
  const [targetLabel, setTargetLabel] = useState("");

  const handleNavClick = useCallback((e: MouseEvent) => {
    const anchor = (e.target as HTMLElement).closest('a[href^="#"]');
    if (!anchor) return;

    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;

    const targetEl = document.querySelector(href);
    if (!targetEl) return;

    e.preventDefault();

    // Get the label from the section id
    const label = href.replace("#", "").replace(/-/g, " ");
    setTargetLabel(label.charAt(0).toUpperCase() + label.slice(1));
    setActive(true);

    setTimeout(() => {
      targetEl.scrollIntoView({ behavior: "auto" });
      setTimeout(() => setActive(false), 400);
    }, 500);
  }, []);

  useEffect(() => {
    document.addEventListener("click", handleNavClick);
    return () => document.removeEventListener("click", handleNavClick);
  }, [handleNavClick]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ clipPath: "circle(0% at 50% 50%)" }}
          animate={{ clipPath: "circle(150% at 50% 50%)" }}
          exit={{ clipPath: "circle(0% at 50% 50%)" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-background/95 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.1, duration: 0.3 }}
            className="flex flex-col items-center gap-4"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, ease: "linear", repeat: Infinity }}
              className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center"
            >
              <Code size={20} className="text-primary" />
            </motion.div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-lg font-semibold text-foreground font-mono"
            >
              {targetLabel}
            </motion.span>
            <motion.div
              className="h-0.5 bg-primary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}