"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const massageServices = [
  {
    title: "Kleine Flucht",
    subtitle: "Wellness Rückenmassage",
    price: "35",
    duration: "30 Min",
    description:
      "Ideal um kurz Kraft zu tanken. Löst Verspannungen im Rückenbereich und steigert das allgemeine Wohlbefinden.",
  },
  {
    title: "Tiefe Ruhe",
    subtitle: "Wellness Rückenmassage",
    price: "65",
    duration: "60 Min",
    description:
      "Intensive Erholung für Körper und Geist. Tiefenentspannung, die Verspannungen löst und zur Ruhe führt.",
    popular: true,
  },
  {
    title: "Kopf & Nacken",
    subtitle: "Entspannungsmassage",
    price: "40",
    duration: "30 Min",
    description:
      "Löst Anspannung im Kopf und kann entspannend für den ganzen Körper wirken. Stressmindernd und beruhigend.",
  },
  {
    title: "Ayurveda Traum",
    subtitle: "Ganzkörpermassage",
    price: "85",
    duration: "75 Min",
    description:
      "Mit warmem Kräuteröl. Steigert das Wohlempfinden, fördert Tiefenentspannung und kann Energieblockaden lösen.",
  },
];

const kosmetikServices = [
  {
    title: "SOTHYS Glow",
    subtitle: "DX Glow Behandlung",
    price: "79",
    duration: "60 Min",
    description:
      "Exklusive Gesichtspflege für strahlende Haut. Mit der Kraft der Natur zu natürlicher Regeneration.",
    featured: true,
  },
  {
    title: "Basis Pflege",
    subtitle: "Gesichtsbehandlung",
    price: "59",
    duration: "45 Min",
    description:
      "Reinigung, Peeling und Pflege für jeden Hauttyp. Der perfekte Einstieg in professionelle Hautpflege.",
  },
  {
    title: "Anti-Aging",
    subtitle: "Premium Behandlung",
    price: "99",
    duration: "75 Min",
    description:
      "Intensive Behandlung zur Stimulation der natürlichen Regenerationsfähigkeit der Haut.",
  },
];

export function Services() {
  return (
    <section id="leistungen" className="py-20 md:py-32 bg-[#1a0b2e]">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-[#d4af37] text-3xl md:text-4xl lg:text-5xl mb-4"
            style={{ fontFamily: "Cinzel, serif" }}
          >
            Deine Auszeit
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Wähle dein persönliches Verwöhnprogramm. Alle Behandlungen werden
            mit hochwertigen Bio-Ölen und SOTHYS Produkten durchgeführt.
          </p>
        </motion.div>

        {/* Massage Services */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white/80 text-xl uppercase tracking-wider mb-8 text-center"
          >
            Wellness-Massagen
          </motion.h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {massageServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-6 border transition-all duration-300 hover:-translate-y-2 ${
                  service.popular
                    ? "border-[#d4af37] bg-[#8e65b5]/10"
                    : "border-white/10 bg-white/5 hover:border-[#8e65b5] hover:bg-[#8e65b5]/10"
                }`}
              >
                {service.popular && (
                  <div className="absolute top-0 right-0 bg-[#d4af37] text-black text-xs font-bold px-3 py-1">
                    BELIEBT
                  </div>
                )}

                <p className="text-white/50 text-xs uppercase tracking-wider mb-2">
                  {service.subtitle}
                </p>

                <div
                  className="text-[#d4af37] text-4xl mb-2"
                  style={{ fontFamily: "Cinzel, serif" }}
                >
                  {service.price}
                  <span className="text-lg">€</span>
                </div>

                <h4
                  className="text-white text-lg mb-3"
                  style={{ fontFamily: "Cinzel, serif" }}
                >
                  {service.title}
                </h4>

                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                <p className="text-[#8e65b5] text-sm">{service.duration}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Kosmetik Services */}
        <div>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white/80 text-xl uppercase tracking-wider mb-8 text-center"
          >
            Gesichtspflege & Kosmetik
          </motion.h3>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {kosmetikServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-6 border transition-all duration-300 hover:-translate-y-2 ${
                  service.featured
                    ? "border-[#d4af37] bg-[#8e65b5]/10"
                    : "border-white/10 bg-white/5 hover:border-[#8e65b5] hover:bg-[#8e65b5]/10"
                }`}
              >
                {service.featured && (
                  <div className="absolute top-0 right-0 bg-[#d4af37] text-black text-xs font-bold px-3 py-1">
                    HIGHLIGHT
                  </div>
                )}

                <p className="text-white/50 text-xs uppercase tracking-wider mb-2">
                  {service.subtitle}
                </p>

                <div
                  className="text-[#d4af37] text-4xl mb-2"
                  style={{ fontFamily: "Cinzel, serif" }}
                >
                  {service.price}
                  <span className="text-lg">€</span>
                </div>

                <h4
                  className="text-white text-lg mb-3"
                  style={{ fontFamily: "Cinzel, serif" }}
                >
                  {service.title}
                </h4>

                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                <p className="text-[#8e65b5] text-sm">{service.duration}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Gutscheine Hinweis */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-8 border border-[#d4af37]/30 bg-[#d4af37]/5"
        >
          <p className="text-[#d4af37] text-lg mb-2">Geschenk-Gutscheine erhältlich</p>
          <p className="text-white/60 text-sm">
            Verschenken Sie eine Auszeit. Gutscheine für alle Behandlungen verfügbar.
          </p>
        </motion.div>

        {/* Hinweis */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-white/40 text-xs text-center mt-8"
        >
          Wellness-Massagebehandlungen sind keine Heilbehandlungen. Alle Preise
          inkl. MwSt.
        </motion.p>
      </div>
    </section>
  );
}
