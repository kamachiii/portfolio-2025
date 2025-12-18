"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { CanvasBackground } from "@/components/canvas-background";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 overflow-hidden">
      <CanvasBackground shape="box" />
      <div className="container px-4 md:px-6 relative z-10">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
            Experience
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            My professional journey and internship experience
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ x: 5 }}
            transition={{ duration: 0.3 }}
            viewport={{ once: true }}
            className="group relative border-l border-border pl-8 pb-8 last:pb-0 hover:border-primary transition-colors duration-300"
          >
            <div className="absolute -left-3 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background group-hover:border-primary group-hover:text-primary transition-colors duration-300">
              <Briefcase className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
            </div>

            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                Internship
              </span>
              <span className="text-sm text-muted-foreground">
                Jan 2023 - July 2023
              </span>
            </div>

            <h3 className="text-xl font-bold text-foreground">
              Software Engineer Intern
            </h3>
            <p className="text-lg font-medium text-foreground/80 mb-4">
              PT. Zegen Solusi Mandiri
            </p>

            <ul className="list-disc pl-4 space-y-2 text-muted-foreground">
              <li>
                Assisted in the development and maintenance of backend RESTful APIs using PHP and Laravel, improving data retrieval efficiency.
              </li>
              <li>
                Collaborated with the frontend team to integrate APIs and fix bugs, ensuring seamless user experience across the application.
              </li>
              <li>
                Participated in database schema design and optimizations for MySQL databases to support new feature requirements.
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
