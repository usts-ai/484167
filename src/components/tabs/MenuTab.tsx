import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MENU_ITEMS } from "../../data/mockData";
import { IconCart } from "../icons";

const categories = ["Tous", "Rolls", "Sashimi", "Bowls", "Menus"];

const MenuTab: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("Tous");

  return (
    <div className="px-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-5"
      >
        <h1 className="text-white text-2xl font-bold">Notre menu</h1>
        <p className="text-white/60 text-sm mt-1">
          Des recettes fraiches preparees chaque jour
        </p>
      </motion.div>

      <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide -mx-1 px-1">
        {categories.map((cat) => (
          <motion.button
            key={cat}
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory(cat)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              activeCategory === cat
                ? "bg-[#C62828] text-white shadow-lg shadow-[#C62828]/40"
                : "bg-white/10 text-white/70"
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="space-y-4"
        >
          {MENU_ITEMS.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ scale: 1.01 }}
              className="flex gap-4 p-3 rounded-2xl bg-white/5 border border-white/10 overflow-hidden"
            >
              <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                {item.isNew && (
                  <span className="absolute top-1 left-1 px-2 py-0.5 rounded-full bg-[#FFD54F] text-[#1A0A0A] text-[10px] font-bold">
                    Nouveau
                  </span>
                )}
                {item.tag && (
                  <span className="absolute bottom-1 left-1 px-2 py-0.5 rounded-full bg-[#C62828] text-white text-[10px] font-bold">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                <div>
                  <h3 className="text-white font-semibold">{item.name}</h3>
                  <p className="text-white/50 text-xs mt-1 line-clamp-2">
                    {item.description}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[#FFD54F] font-bold text-lg">
                    {item.price.toFixed(2)} €
                  </span>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-9 h-9 rounded-full bg-[#C62828] flex items-center justify-center text-white shadow-lg"
                    aria-label="Ajouter au panier"
                  >
                    <IconCart className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default MenuTab;
