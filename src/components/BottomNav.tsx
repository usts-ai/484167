import React from "react";
import { motion } from "framer-motion";
import { TabId } from "../data/mockData";
import { IconHome, IconMap, IconMenu, IconStar } from "./icons";

interface BottomNavProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string; Icon: React.FC<{ className?: string }> }[] = [
  { id: "accueil", label: "Accueil", Icon: IconHome },
  { id: "menu", label: "Menu", Icon: IconMenu },
  { id: "fidelite", label: "Fidelite", Icon: IconStar },
  { id: "carte", label: "Carte", Icon: IconMap },
];

const BottomNav: React.FC<BottomNavProps> = ({ active, onChange }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-2 max-w-md mx-auto">
      <motion.div
        initial={{ y: 80 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 260, damping: 24 }}
        className="relative bg-[#1A0A0A]/95 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl shadow-black/40 px-2 py-2"
      >
        <div className="flex items-center justify-around relative">
          {tabs.map((tab) => {
            const isActive = active === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChange(tab.id)}
                className="relative flex flex-col items-center gap-1 py-2 px-3 min-w-[64px]"
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-gradient-to-r from-[#C62828] to-[#8B0000] rounded-2xl"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <tab.Icon
                  className={`relative z-10 w-5 h-5 transition-colors ${
                    isActive ? "text-white" : "text-white/50"
                  }`}
                />
                <span
                  className={`relative z-10 text-[10px] font-semibold transition-colors ${
                    isActive ? "text-white" : "text-white/50"
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>
    </nav>
  );
};

export default BottomNav;
