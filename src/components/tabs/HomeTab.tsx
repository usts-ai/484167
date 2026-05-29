import React from "react";
import { motion } from "framer-motion";
import { HERO_IMAGE, MENU_ITEMS, NOTIFICATIONS, USER } from "../../data/mockData";
import { IconChevron, IconInstagram, IconLocation } from "../icons";

interface HomeTabProps {
  onNavigateMenu: () => void;
  onNavigateStores: () => void;
  onNavigateLoyalty: () => void;
}

const HomeTab: React.FC<HomeTabProps> = ({
  onNavigateMenu,
  onNavigateStores,
  onNavigateLoyalty,
}) => {
  const progress = Math.round((USER.points / USER.nextReward) * 100);

  return (
    <div className="px-4">
      <motion.section
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="origin-top"
      >
        <div className="relative h-52 rounded-3xl overflow-hidden shadow-2xl shadow-black/30">
          <img
            src={HERO_IMAGE}
            alt="Restaurant sushi"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0A] via-[#1A0A0A]/40 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-3 py-1 rounded-full bg-[#FFD54F] text-[#1A0A0A] text-xs font-bold mb-2"
            >
              Nouveau menu printemps
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-white text-2xl font-bold leading-tight"
            >
              Savourez le Japon
              <br />
              <span className="text-[#FFD54F]">a deux pas de chez vous</span>
            </motion.h1>
          </div>
        </div>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-2 gap-3 mt-5"
      >
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onNavigateStores}
          className="col-span-1 p-4 rounded-2xl bg-gradient-to-br from-[#0D47A1] to-[#1565C0] text-left shadow-lg"
        >
          <IconLocation className="w-6 h-6 text-white mb-2" />
          <p className="text-white font-semibold text-sm">Trouver un restaurant</p>
          <p className="text-white/70 text-xs mt-1">3 a proximite</p>
        </motion.button>
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onNavigateLoyalty}
          className="col-span-1 p-4 rounded-2xl bg-gradient-to-br from-[#C62828] to-[#8B0000] text-left shadow-lg"
        >
          <span className="text-[#FFD54F] text-2xl font-bold">{USER.points}</span>
          <p className="text-white font-semibold text-sm">Points fidelite</p>
          <p className="text-white/70 text-xs mt-1">Niveau {USER.tier}</p>
        </motion.button>
      </motion.div>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6"
      >
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-bold text-lg">Notifications</h2>
          <span className="text-[#FFD54F] text-xs font-medium">2 nouvelles</span>
        </div>
        <div className="space-y-2">
          {NOTIFICATIONS.map((n, i) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.55 + i * 0.08 }}
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.12)" }}
              className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10 cursor-pointer"
            >
              <div className="w-2 h-2 rounded-full bg-[#C62828] shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">{n.title}</p>
                <p className="text-white/50 text-xs">{n.time}</p>
              </div>
              <IconChevron className="w-4 h-4 text-white/40 shrink-0" />
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/10"
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-white font-semibold text-sm">Progression fidelite</p>
            <p className="text-white/50 text-xs">
              {USER.nextReward - USER.points} pts avant la prochaine recompense
            </p>
          </div>
          <span className="text-[#FFD54F] font-bold text-lg">{progress}%</span>
        </div>
        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
            className="h-full rounded-full bg-gradient-to-r from-[#FFD54F] to-[#FF8F00]"
          />
        </div>
      </motion.section>

      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-[#E1306C] to-[#C13584] text-white font-semibold text-sm shadow-lg"
      >
        <IconInstagram className="w-5 h-5" />
        Gagner 50 pts — Suivre sur Instagram
      </motion.button>

      <section className="mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-bold text-lg">Populaires</h2>
          <button
            type="button"
            onClick={onNavigateMenu}
            className="text-[#FFD54F] text-sm font-medium"
          >
            Voir tout
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
          {MENU_ITEMS.slice(0, 3).map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              whileHover={{ y: -4 }}
              className="shrink-0 w-40 rounded-2xl overflow-hidden bg-white/5 border border-white/10"
            >
              <div className="h-28 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3">
                <p className="text-white text-sm font-semibold truncate">{item.name}</p>
                <p className="text-[#FFD54F] text-sm font-bold mt-1">
                  {item.price.toFixed(2)} €
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeTab;
