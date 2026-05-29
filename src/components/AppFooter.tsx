import React from "react";
import { motion } from "framer-motion";
import { IconInstagram } from "./icons";

const footerLinks = [
  { label: "Mentions legales", href: "#" },
  { label: "Confidentialite", href: "#" },
  { label: "CGU", href: "#" },
  { label: "Contact", href: "#" },
];

const socials = [
  { label: "Instagram", Icon: IconInstagram },
];

const AppFooter: React.FC = () => {
  return (
    <footer className="mt-8 mb-28 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl bg-gradient-to-br from-[#1A0A0A] to-[#2D1515] border border-white/10 p-6 overflow-hidden relative"
      >
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#C62828]/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-[#FFD54F]/10 rounded-full blur-2xl" />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-[#FFD54F] font-bold text-lg">Sakura Rolls</p>
              <p className="text-white/60 text-xs mt-1">
                Application mobile v2.0 — Demo
              </p>
            </div>
            <div className="flex gap-2">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href="#"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#FFD54F] hover:bg-[#C62828]/30 transition-colors"
                  aria-label={s.label}
                >
                  <s.Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-5">
            {footerLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                whileHover={{ x: 4, color: "#FFD54F" }}
                className="text-white/70 text-xs py-1.5 transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          <div className="h-px bg-white/10 mb-4" />

          <p className="text-white/40 text-[10px] text-center leading-relaxed">
            © 2026 Sakura Rolls. Tous droits reserves. Points de vente, menu et
            fidelite — prototype visuel sans backend.
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

export default AppFooter;
