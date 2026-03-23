import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { GraduationCap } from "lucide-react";

export default function EducationSection() {
  return (
    <section id="education" className="py-20">
      <div className="section-container">
        <SectionHeading title="My Education" subtitle="Academic background and qualifications" />

        <div className="max-w-2xl mx-auto relative border-l-2 border-primary/30 space-y-10">
          {[
            {
              status: "Currently Pursuing",
              title: "BSc in Computer Science & Engineering",
              institution: "United International University",
              description: "Building a strong foundation in algorithms, data structures, and software engineering while pursuing my passion for web development.",
            },
            {
              status: "Completed",
              title: "Higher Secondary Certificate (HSC)",
              institution: "Govt. Rajendra College",
              description: "Successfully completed higher secondary education, strengthening analytical thinking and academic discipline.",
            },
            {
              status: "Completed",
              title: "Secondary School Certificate (SSC)",
              institution: "Faridpur Sugar Mills High School",
              description: "Built a solid academic foundation with a focus on science, developing early problem-solving skills.",
            },
          ].map((edu, i) => (
            <motion.div
              key={edu.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative pl-8"
            >
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                <GraduationCap size={14} className="text-primary-foreground" />
              </div>
              <div className="glass-card rounded-xl p-6 hover-lift">
                <span className="text-xs font-mono text-primary mb-1 block">{edu.status}</span>
                <h3 className="text-xl font-bold text-foreground mb-1">{edu.title}</h3>
                <p className="text-muted-foreground font-medium">{edu.institution}</p>
                <p className="text-sm text-muted-foreground mt-2">{edu.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
