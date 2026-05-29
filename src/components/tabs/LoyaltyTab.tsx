import React from "react";
import { motion } from "framer-motion";
import { REWARDS, USER } from "../../data/mockData";
import { IconInstagram, IconStar } from "../icons";

const LoyaltyTab: React.FC = () => {
  const progress = (USER.points / USER.nextReward) * 100;
  const circumference = 2 * Math.PI * 54;
  const strokeOffset = circumference - (progress / 100) * circumference;

  return (
    <div className="px-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <h1 className="text-white text-2xl font-bold">Programme fidelite</h1>
        <p className="text-white/60 text-sm mt-1">
          Cumulez des points a chaque commande et interaction
        </p>
      </motion.div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="relative mx-auto w-48 h-48 mb-6"
      >
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="8"
          />
          <motion.circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="url(#goldGrad)"
            strokeWidth="8"
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: strokeOffset }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            strokeDasharray={circumference}
          />
          <defs>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFD54F" />
              <stop offset="100%" stopColor="#FF8F00" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <IconStar className="w-6 h-6 text-[#FFD54F] mb-1" />
          <span className="text-white text-3xl font-bold">{USER.points}</span>
          <span className="text-white/50 text-xs">points</span>
          <span className="mt-1 px-2 py-0.5 rounded-full bg-[#C62828]/30 text-[#FFD54F] text-[10px] font-bold">
            {USER.tier}
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-3 gap-2 mb-6"
      >
        {[
          { label: "Commandes", value: "24" },
          { label: "Offres utilisees", value: "7" },
          { label: "Pts Instagram", value: "150" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.08 }}
            className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center"
          >
            <p className="text-[#FFD54F] font-bold text-lg">{stat.value}</p>
            <p className="text-white/50 text-[10px] mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-gradient-to-r from-[#E1306C] via-[#C13584] to-[#833AB4] text-white font-semibold mb-6 shadow-xl"
      >
        <IconInstagram className="w-5 h-5" />
        +50 points — Cliquer sur notre Instagram
      </motion.button>

      <h2 className="text-white font-bold text-lg mb-3">Recompenses disponibles</h2>
      <div className="space-y-3">
        {REWARDS.map((reward, i) => {
          const unlocked = USER.points >= reward.points;
          return (
            <motion.div
              key={reward.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              whileHover={{ scale: unlocked ? 1.02 : 1 }}
              className={`flex gap-4 p-3 rounded-2xl border overflow-hidden ${
                unlocked
                  ? "bg-gradient-to-r from-[#C62828]/20 to-transparent border-[#C62828]/40"
                  : "bg-white/5 border-white/10 opacity-70"
              }`}
            >
              <img
                src={reward.image}
                alt={reward.title}
                className="w-16 h-16 rounded-xl object-cover shrink-0"
              />
              <div className="flex-1 flex flex-col justify-center">
                <p className="text-white font-semibold">{reward.title}</p>
                <p className="text-white/50 text-xs mt-0.5">
                  {reward.points} points requis
                </p>
              </div>
              <span
                className={`self-center px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                  unlocked
                    ? "bg-[#2E7D32] text-white"
                    : "bg-white/10 text-white/50"
                }`}
              >
                {unlocked ? "Disponible" : "Verrouille"}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default LoyaltyTab;
