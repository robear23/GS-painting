"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      image: "/reviews 1.PNG",
      alt: "Customer review highlighting attention to detail",
      highlight: "Meticulous Attention to Detail",
      snippet: "Georgia's work is flawless. The attention to detail and precision in every room was beyond our expectations.",
    },
    {
      image: "/reviews 2.PNG",
      alt: "Customer review highlighting cleanliness and communication",
      highlight: "Clean, Tidy & Friendly",
      snippet: "Not only is the finish perfect, but the communication was excellent and the house was left spotless every day.",
    },
    {
      image: "/reviews 3.PNG",
      alt: "Customer review highlighting wallpapering and tiling",
      highlight: "Exceptional Wallpapering & Tiling",
      snippet: "The tiling in the bathroom and the wallpaper in the lounge look incredible. True professionals.",
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-brand-slate text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1604014237800-1c9102c219da?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/20 border border-brand-primary/50 text-brand-primary mb-6"
          >
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <span className="ml-2 font-bold text-white">100% Recommended</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            What Our Clients Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-white/70"
          >
            Real feedback from local homeowners across Northamptonshire.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-colors duration-300 flex flex-col p-8"
            >
              <Quote className="w-10 h-10 text-brand-primary/50 mb-6" />
              <h3 className="text-xl font-bold mb-4 text-brand-surface">
                {review.highlight}
              </h3>
              <p className="text-white/80 italic text-lg leading-relaxed">
                "{review.snippet}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
