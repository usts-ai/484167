import React from "react";
import { motion } from "framer-motion";
import { IconBell, IconCart } from "./icons";
import { BRAND, USER } from "../data/mockData";

interface MobileHeaderProps {
  scrolled: boolean;
  onNotifClick: () => void;
}

const MobileHeader: React.FC<MobileHeaderProps> = ({ scrolled, onNotifClick }) => {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 px-4 pt-3 pb-3 transition-all duration-300 ${
        scrolled
          ? "bg-[#1A0A0A]/95 backdrop-blur-xl shadow-lg shadow-black/20"
          : "bg-gradient-to-b from-[#1A0A0A]/80 to-transparent"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 12, scale: 1.05 }}
            className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#C62828] to-[#8B0000] flex items-center justify-center shadow-lg shadow-[#C62828]/40"
          >
            <span className="text-white font-bold text-lg">S</span>
          </motion.div>
          <div>
            <p className="text-[#FFD54F] text-xs font-medium tracking-wider uppercase">
              {BRAND.name}
            </p>
            <p className="text-white text-sm font-semibold">
              Bonjour, {USER.firstName}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={onNotifClick}
            className="relative w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"
            aria-label="Notifications"
          >
            <IconBell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FFD54F] rounded-full animate-pulse" />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="w-10 h-10 rounded-full bg-[#C62828] flex items-center justify-center text-white shadow-lg shadow-[#C62828]/50"
            aria-label="Panier"
          >
            <IconCart className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default MobileHeader;
