"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function SothysBanner() {
  return (
    <section id="sothys" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/sothys-produkte.jpeg"
          alt="SOTHYS Paris Produkte"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-white/95" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-[#1a0b2e]/60 uppercase tracking-[4px] text-sm mb-4">
            Offizielle Partnerin
          </p>

          <h2
            className="text-[#1a0b2e] text-4xl md:text-5xl lg:text-6xl mb-6"
            style={{ fontFamily: "Cinzel, serif" }}
          >
            SOTHYS PARIS
          </h2>

          <div className="w-20 h-[1px] bg-[#d4af37] mx-auto mb-8" />

          <p className="text-[#1a0b2e]/70 max-w-2xl mx-auto text-lg leading-relaxed">
            Seit über 75 Jahren steht SOTHYS für exklusive Hautpflege aus
            Frankreich. In meinem Institut verwende ich ausschließlich diese
            hochwertigen Produkte für Ihre Behandlungen.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-8">
            {[
              "100% Made in France",
              "Natürliche Wirkstoffe",
              "Exklusive Formulierungen",
            ].map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="flex items-center gap-2 text-[#1a0b2e]/80"
              >
                <span className="w-2 h-2 bg-[#d4af37] rounded-full" />
                {feature}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Product Images */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl mx-auto"
        >
          <div className="relative aspect-square overflow-hidden rounded-lg shadow-lg">
            <Image
              src="/images/sothys-dx-glow.jpeg"
              alt="SOTHYS DX Glow"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-lg shadow-lg">
            <Image
              src="/images/sothys-handtuecher.jpeg"
              alt="SOTHYS Handtücher"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-lg shadow-lg col-span-2 md:col-span-1">
            <Image
              src="/images/wartebereich.jpeg"
              alt="SOTHYS Produktregal"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
