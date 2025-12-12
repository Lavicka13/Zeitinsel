"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Caro S.",
    date: "November 2025",
    text: "Ich war das erste Mal in der Zeitinsel und fühlte mich schon vor den eigentlichen Räumlichkeiten sehr wohl. Die Massage war super entspannend und wohltuend. Auch mit der Gesichtsbehandlung war ich sehr zufrieden. Ich fühlte mich, einfach gesagt, einmal umgedreht, was heißen soll, dass ich den Aufenthalt hier sehr genossen hab. Ich würde die Zeitinsel zu 100% weiterempfehlen!",
    rating: 5,
  },
  {
    name: "Edeltraud F.",
    date: "November 2025",
    text: "Die Wellness-Zeitinsel ist ein traumhaft schönes Gefühl für mich gewesen. Mit besinnlicher Musik, schönem Duft und den warmen Händen der Masseurin Ruth, konnte ich richtig gut abschalten um die Massage mit allen Sinnen zu genießen. Die Masseurin kennt sich in ihrem Geschäft gut aus. Sie achtet auf Kleinigkeiten und geht fachkundig auf den Behandelnden ein. Selbst in der Nacht, nach der Massage, schläft man wie ein Baby. Ich kann sie nur wärmstens weiterempfehlen!",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="erfahrungen" className="py-20 md:py-32 bg-[#23113a]">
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
            Erfahrungen
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Was unsere Gäste über ihre Zeit in der Zeitinsel sagen
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative p-8 border border-white/10 bg-white/5"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-[#d4af37]/20" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#d4af37] text-[#d4af37]"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/80 leading-relaxed mb-6 italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">{testimonial.name}</p>
                  <p className="text-white/50 text-sm">{testimonial.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-white/60">
            Auch Sie möchten Ihre Erfahrung teilen?
          </p>
          <p className="text-[#d4af37] mt-2">
            Wir freuen uns über Ihre Bewertung!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
