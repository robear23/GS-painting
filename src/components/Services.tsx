"use client";

import { motion } from "framer-motion";
import { Paintbrush, Droplets, Home, Sparkles } from "lucide-react";

const services = [
  {
    title: "Interior Painting & Decorating",
    description:
      "Comprehensive wall, ceiling, and precision woodwork painting tailored to refresh any room.",
    icon: <Paintbrush className="w-8 h-8 text-brand-primary" />,
  },
  {
    title: "Bathroom & Kitchen Refurbishments",
    description:
      "Specialized moisture-resistant painting, clean-line updates, and decorative styling for high-use spaces.",
    icon: <Droplets className="w-8 h-8 text-brand-secondary" />,
  },
  {
    title: "Full Property Makeovers",
    description:
      "Complete internal aesthetic upgrades for domestic homes looking for a professional, cohesive look.",
    icon: <Home className="w-8 h-8 text-brand-primary" />,
  },
  {
    title: "Surface Preparation",
    description:
      "Meticulous sanding, filling, and priming surfaces to guarantee a sleek, long-lasting finish.",
    icon: <Sparkles className="w-8 h-8 text-brand-secondary" />,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold text-brand-slate mb-6"
          >
            Premium Decorating <span className="text-brand-primary">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-brand-slate/70"
          >
            Delivering high-quality, professional results tailored to your home's unique needs.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-brand-surface p-8 rounded-2xl border border-transparent hover:border-brand-primary/30 shadow-sm hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-brand-slate mb-4 relative z-10">
                {service.title}
              </h3>
              
              <p className="text-brand-slate/70 leading-relaxed relative z-10">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
