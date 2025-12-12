"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Welcome() {
  return (
    <section id="willkommen" className="min-h-[80vh] flex flex-col lg:flex-row">
      {/* Text Side */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex-1 bg-[#23113a] p-10 md:p-16 lg:p-20 flex flex-col justify-center"
      >
        <h2
          className="text-[#d4af37] text-2xl md:text-3xl lg:text-4xl mb-6"
          style={{ fontFamily: "Cinzel, serif" }}
        >
          Das Willkommens-Ritual
        </h2>

        <blockquote
          className="text-[#d4af37] text-xl md:text-2xl italic mb-8"
          style={{ fontFamily: "Cinzel, serif" }}
        >
          &ldquo;Du bist herzlich willkommen.&rdquo;
        </blockquote>

        <div className="space-y-6 text-white/80 leading-relaxed">
          <p>
            Für mich bist du keine Nummer im Terminkalender. In meiner Zeitinsel
            lade ich dich ein, den Anker zu werfen.
          </p>
          <p>
            Umgeben von sanftem Licht und warmem Holz schaffen wir gemeinsam
            einen Moment, der nur dir gehört. Mit der Kraft der Natur und der
            Exklusivität von{" "}
            <strong className="text-white">SOTHYS Paris</strong>.
          </p>
          <p>
            Schönheitspflege und Kosmetik ist schon immer meine Leidenschaft.
            Nach der Ausbildung zur Kosmetikerin machte ich mich nebenberuflich
            selbstständig. Im Oktober 2025 eröffnete ich meinen eigenen kleinen
            und feinen Schönheitssalon.
          </p>
          <p>
            Außerdem absolvierte ich 2025 die Ausbildung zur
            Wellness-Massagetherapeutin. Seit Mai 2025 können Sie verschiedene
            Wellnessmassagen in meinem Salon genießen.
          </p>
        </div>

        {/* Features */}
        <div className="mt-10 grid grid-cols-2 gap-4">
          {[
            "Bio-Öle",
            "Hausbesuche möglich",
            "Flexible Termine",
            "Ruhige Atmosphäre",
          ].map((feature, index) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.4 }}
              className="flex items-center gap-2 text-white/70 text-sm"
            >
              <span className="w-2 h-2 bg-[#d4af37] rounded-full" />
              {feature}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Image Side */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex-1 relative min-h-[400px] lg:min-h-0"
      >
        <Image
          src="/images/collage.jpeg"
          alt="Ruth-Annette Schwendtner und Die Zeitinsel"
          fill
          className="object-cover"
        />
        {/* Subtle Overlay */}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#23113a]/20" />
      </motion.div>
    </section>
  );
}
