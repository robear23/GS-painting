"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Paintbrush, Droplets, Home, Sparkles } from "lucide-react";

const services = [
  {
    title: "Interior Painting & Decorating",
    description:
      "Comprehensive wall, ceiling, and precision woodwork painting tailored to refresh any room.",
    icon: <Paintbrush className="w-8 h-8 text-brand-primary" />,
    image: "/interior-painting.png",
  },
  {
    title: "Bathroom & Kitchen Refurbishments",
    description:
      "Specialized moisture-resistant painting, clean-line updates, and decorative styling for high-use spaces.",
    icon: <Droplets className="w-8 h-8 text-brand-secondary" />,
    image: "/kitchen-bathroom.png",
  },
  {
    title: "Full Property Makeovers",
    description:
      "Complete internal aesthetic upgrades for domestic homes looking for a professional, cohesive look.",
    icon: <Home className="w-8 h-8 text-brand-primary" />,
    image: "/property-makeover.png",
  },
  {
    title: "Surface Preparation",
    description:
      "Meticulous sanding, filling, and priming surfaces to guarantee a sleek, long-lasting finish.",
    icon: <Sparkles className="w-8 h-8 text-brand-secondary" />,
    image: "/surface-prep.png",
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
              className="bg-brand-surface rounded-2xl border border-transparent hover:border-brand-primary/30 shadow-sm hover:shadow-xl transition-all duration-300 group relative overflow-hidden flex flex-col h-full"
            >
              {/* Service Image */}
              <div className="relative h-60 w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Service Details */}
              <div className="p-8 relative flex-1 flex flex-col justify-between">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-brand-primary/5">
                    {service.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-brand-slate mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="text-brand-slate/70 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

