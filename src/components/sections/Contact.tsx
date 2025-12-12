"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import Image from "next/image";

const contactInfo = [
  {
    icon: Phone,
    label: "Telefon",
    value: "0151 708 36 557",
    href: "tel:+4915170836557",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Nachricht senden",
    href: "https://wa.me/4915170836557",
  },
  {
    icon: Mail,
    label: "E-Mail",
    value: "rasch.kosmetik@gmail.com",
    href: "mailto:rasch.kosmetik@gmail.com",
  },
  {
    icon: MapPin,
    label: "Adresse",
    value: "Im Pfandwasen 25, 74572 Blaufelden",
    href: "https://maps.google.com/?q=Im+Pfandwasen+25+74572+Blaufelden",
  },
];

const faqItems = [
  {
    question: "Was soll ich mitbringen?",
    answer: "Bitte bringen Sie ein Badetuch mit.",
  },
  {
    question: "Muss ich mich komplett ausziehen?",
    answer: "Nein, der Slip bleibt an. Bei Bedarf kann auch der BH anbehalten werden.",
  },
  {
    question: "Wie lange dauert eine Behandlung?",
    answer: "Massagen: 30-75 Minuten. Kosmetik: 30-90 Minuten.",
  },
  {
    question: "Gibt es Parkplätze?",
    answer: "Ja, Privatparkplätze direkt vor dem Haus.",
  },
  {
    question: "Ist der Salon barrierefrei?",
    answer: "Nein, leider befinden sich die Räumlichkeiten in der 1. Etage (Treppen).",
  },
];

export function Contact() {
  return (
    <section id="kontakt" className="py-20 md:py-32 bg-[#1a0b2e]">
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
            Kontakt & Termine
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Vereinbaren Sie Ihren persönlichen Termin. Ich freue mich auf Sie!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 border border-white/10 bg-white/5 hover:border-[#d4af37]/50 hover:bg-[#d4af37]/5 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 flex items-center justify-center bg-[#d4af37]/10 group-hover:bg-[#d4af37]/20 transition-colors">
                    <item.icon className="w-5 h-5 text-[#d4af37]" />
                  </div>
                  <div>
                    <p className="text-white/50 text-sm">{item.label}</p>
                    <p className="text-white group-hover:text-[#d4af37] transition-colors">
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Opening Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-8 p-6 border border-[#d4af37]/30 bg-[#d4af37]/5"
            >
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-[#d4af37]" />
                <h3 className="text-[#d4af37] text-lg" style={{ fontFamily: "Cinzel, serif" }}>
                  Öffnungszeiten
                </h3>
              </div>
              <p className="text-white/80 mb-2">Montag - Samstag</p>
              <p className="text-white font-medium">Nur nach Vereinbarung</p>
              <p className="text-white/60 text-sm mt-4">
                Flexible Termingestaltung nach Ihren Wünschen
              </p>
            </motion.div>
          </motion.div>

          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3
              className="text-white text-xl mb-6"
              style={{ fontFamily: "Cinzel, serif" }}
            >
              Häufige Fragen
            </h3>

            <div className="space-y-4">
              {faqItems.map((item, index) => (
                <motion.div
                  key={item.question}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 border border-white/10 bg-white/5"
                >
                  <p className="text-white font-medium mb-2">{item.question}</p>
                  <p className="text-white/60 text-sm">{item.answer}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
