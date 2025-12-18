"use client";

import { motion } from "framer-motion";
import { Server, Layout, Database } from "lucide-react";
import { CanvasBackground } from "@/components/canvas-background";

const skills = [
  {
    category: "Languages",
    icon: <Server className="h-6 w-6" />,
    items: ["Golang", "PHP", "Java", "TypeScript"],
  },
  {
    category: "Frontend",
    icon: <Layout className="h-6 w-6" />,
    items: ["React", "Next.js", "Flutter", "Tailwind CSS"],
  },
  {
    category: "Backend & Database",
    icon: <Database className="h-6 w-6" />,
    items: ["Laravel", "PostgreSQL", "MySQL", "MongoDB"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-24 bg-secondary/20 overflow-hidden">
      <CanvasBackground shape="dodecahedron" />
      <div className="container px-4 md:px-6 relative z-10">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
            Technical Skills
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Technologies I use to build scalable and efficient solutions
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              viewport={{ once: true }}
              className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                {skill.icon}
              </div>
              <h3 className="mb-2 text-xl font-bold text-card-foreground">
                {skill.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-md border border-input bg-secondary px-2.5 py-0.5 text-sm font-medium text-secondary-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
