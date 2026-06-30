"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-[90vh] flex items-center bg-brand-surface">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1589834390005-5d4fb9bf3d32?q=80&w=2000&auto=format&fit=crop"
          alt="Premium interior decorating"
          fill
          className="object-cover object-center opacity-30 md:opacity-100 md:w-1/2 md:left-1/2 md:object-cover"
          priority
        />
        {/* Gradient overlay for mobile or split screen effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-surface via-brand-surface/95 to-transparent md:w-2/3 z-10" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-brand-primary/20 mb-6"
          >
            <CheckCircle2 className="w-5 h-5 text-brand-primary" />
            <span className="text-sm font-medium text-brand-slate">
              100% Recommended Local Specialists in Northamptonshire
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-brand-slate leading-tight mb-6"
          >
            Flawless <span className="text-brand-primary">Transformations</span>{" "}
            for Your Home.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-brand-slate/80 mb-8 max-w-xl"
          >
            For all your decorating needs—delivering professional, high-quality
            home transformations at budget-friendly local prices.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-secondary text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl group"
            >
              Get Your Free Estimate
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center justify-center gap-2 bg-white text-brand-slate border-2 border-brand-slate/10 hover:border-brand-primary hover:text-brand-primary px-8 py-4 rounded-full font-semibold transition-all shadow-sm"
            >
              View Our Work
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
