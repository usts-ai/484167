import React from "react";
import { motion } from "framer-motion";
import { STORES } from "../../data/mockData";
import { IconChevron, IconMap, IconStar } from "../icons";

const StoresTab: React.FC = () => {
  return (
    <div className="px-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-5"
      >
        <h1 className="text-white text-2xl font-bold">Restaurants proches</h1>
        <p className="text-white/60 text-sm mt-1">
          Geolocalisation precise — trouvez votre Sakura Rolls
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
        className="relative h-44 rounded-3xl overflow-hidden mb-5 border border-white/10"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-[#0D47A1]/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0A] to-transparent" />

        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-2 border-[#FFD54F]/60"
        />
        <motion.div
          animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border border-[#FFD54F]/30"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
          <div className="w-8 h-8 rounded-full bg-[#C62828] border-2 border-white shadow-lg flex items-center justify-center">
            <IconMap className="w-4 h-4 text-white" />
          </div>
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <span className="text-white text-xs font-medium bg-black/40 backdrop-blur px-3 py-1.5 rounded-full">
            Position actuelle detectee
          </span>
          <span className="text-[#FFD54F] text-xs font-bold">± 50 m</span>
        </div>
      </motion.div>

      <div className="space-y-3">
        {STORES.map((store, i) => (
          <motion.article
            key={store.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 + i * 0.1 }}
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.08)" }}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 cursor-pointer"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold">{store.name}</h3>
                <p className="text-white/50 text-xs mt-1 truncate">{store.address}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-[#FFD54F] text-xs font-bold">
                    {store.distance}
                  </span>
                  <span className="text-white/40 text-xs">
                    Ouvert jusqu a {store.openUntil}
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2 shrink-0">
                <div className="flex items-center gap-1 text-[#FFD54F]">
                  <IconStar className="w-3.5 h-3.5" />
                  <span className="text-sm font-bold">{store.rating}</span>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 py-1.5 rounded-full bg-[#C62828] text-white text-xs font-semibold"
                >
                  Itineraire
                </motion.button>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
              <span className="text-[#2E7D32] text-xs font-medium">
                Click & Collect disponible
              </span>
              <IconChevron className="w-4 h-4 text-white/40" />
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};

export default StoresTab;
