"use client";

import { motion } from "framer-motion";
import { GraduationCap, School } from "lucide-react";
import { CanvasBackground } from "@/components/canvas-background";

export function About() {
  return (
    <section id="about" className="relative py-24 bg-secondary/20 overflow-hidden">
      <CanvasBackground shape="torusknot" />
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground mb-6">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I am a dedicated IT student at <span className="font-semibold text-primary">STT Terpadu Nurul Fikri</span> with a strong technical foundation built during my time at <span className="font-semibold text-primary">SMK Wikrama Bogor</span>.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Passionate about Fullstack Development, I enjoy building scalable backend systems and creating interactive, user-friendly frontend applications. I am constantly learning new technologies to solve real-world problems.
            </p>
          </motion.div>

          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              Education
            </h3>

            {/* Current Education */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="group rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <h4 className="font-semibold text-lg text-foreground">STT Terpadu Nurul Fikri</h4>
                  <p className="text-primary font-medium">Teknik Informatika</p>
                  <p className="text-sm text-muted-foreground">Current Student</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <School className="h-5 w-5" />
                </div>
              </div>
            </motion.div>

            {/* Past Education */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="group rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <h4 className="font-semibold text-lg text-foreground">SMK Wikrama Bogor</h4>
                  <p className="text-primary font-medium">Software Engineering</p>
                  <p className="text-sm text-muted-foreground">Alumni</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <School className="h-5 w-5" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
