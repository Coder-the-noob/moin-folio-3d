import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Target, TrendingUp, Compass } from "lucide-react";

const points = [
  { icon: Target, text: "Currently seeking opportunities as a Frontend Developer" },
  { icon: TrendingUp, text: "Actively building skills and preparing for professional work" },
  { icon: Compass, text: "Learning backend technologies to become full-stack capable" },
];

export default function JourneySection() {
  return (
    <section id="journey" className="py-20">
      <div className="section-container">
        <SectionHeading title="Career Objective" subtitle="Where I'm headed and what I'm working toward" />

        <div className="max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-muted-foreground mb-10"
          >
            I'm at the beginning of an exciting journey. Open to opportunities where I can contribute, learn, and grow as a developer while building meaningful products.
          </motion.p>

          <div className="space-y-4">
            {points.map(({ icon: Icon, text }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-primary" />
                </div>
                <p className="text-foreground">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
