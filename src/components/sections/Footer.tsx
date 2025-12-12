"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-[#0f0618] border-t border-white/5">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link
              href="#"
              className="text-[#d4af37] text-2xl uppercase tracking-[4px]"
              style={{ fontFamily: "Cinzel, serif" }}
            >
              Zeitinsel
            </Link>
            <p className="text-white/50 text-sm mt-3">
              Für Schönheit · Wellness · Massage
            </p>
            <p className="text-white/40 text-sm mt-6">
              Ruth-A. Schwendtner
              <br />
              Kosmetikerin & Wellness-Massagetherapeutin
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <div className="space-y-2">
              {[
                { href: "#willkommen", label: "Philosophie" },
                { href: "#leistungen", label: "Leistungen & Preise" },
                { href: "#sothys", label: "SOTHYS Paris" },
                { href: "#erfahrungen", label: "Erfahrungen" },
                { href: "#kontakt", label: "Kontakt" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-white/50 hover:text-[#d4af37] transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white text-sm uppercase tracking-wider mb-4">
              Rechtliches
            </h4>
            <div className="space-y-2">
              <Link
                href="/impressum"
                className="block text-white/50 hover:text-[#d4af37] transition-colors text-sm"
              >
                Impressum
              </Link>
              <Link
                href="/datenschutz"
                className="block text-white/50 hover:text-[#d4af37] transition-colors text-sm"
              >
                Datenschutzerklärung
              </Link>
            </div>

            <div className="mt-6">
              <p className="text-white/40 text-xs">
                Mitglied der IHK Heilbronn
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/5 py-6">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Die Zeitinsel. Alle Rechte vorbehalten.
          </p>
          <p className="text-white/30 text-xs">
            Im Pfandwasen 25, 74572 Blaufelden
          </p>
        </div>
      </div>
    </footer>
  );
}
