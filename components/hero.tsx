"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { MagneticButton } from "@/components/magnetic-button";
import { CanvasBackground } from "@/components/canvas-background";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
      {/* 3D Background */}
      <CanvasBackground shape="icosahedron" withStars={true} />
      {/* Gradient Overlay for better text readability */}
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background/80 to-background pointer-events-none" />

      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5 }}
          >
            <span className="rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur-sm">
              Available for Internship
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m <span className="text-primary">Muhammad Kamil</span>
            <br />
            <span className="text-muted-foreground">Fullstack Developer</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-[700px] text-lg text-muted-foreground md:text-xl"
          >
            A dedicated IT student at STT Terpadu Nurul Fikri. Passionate about building scalable backend systems and interactive frontend applications.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <MagneticButton>
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                Contact Me <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#" // Placeholder for CV
                className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                Download CV <Download className="ml-2 h-4 w-4" />
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
