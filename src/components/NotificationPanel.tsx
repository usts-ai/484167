import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NOTIFICATIONS } from "../data/mockData";

interface NotificationPanelProps {
  open: boolean;
  onClose: () => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ open, onClose }) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 left-0 right-0 z-[70] max-w-md mx-auto"
          >
            <div className="m-4 mt-16 rounded-3xl bg-[#1A0A0A] border border-white/10 p-5 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-bold text-lg">Notifications push</h3>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-white/50 text-sm"
                >
                  Fermer
                </button>
              </div>
              <div className="space-y-3">
                {NOTIFICATIONS.map((n, i) => (
                  <motion.div
                    key={n.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="p-3 rounded-2xl bg-white/5 border border-[#C62828]/30"
                  >
                    <p className="text-white text-sm font-medium">{n.title}</p>
                    <p className="text-white/40 text-xs mt-1">{n.time}</p>
                    <p className="text-[#FFD54F] text-[10px] mt-2 font-medium">
                      Basee sur vos preferences et votre emplacement
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default NotificationPanel;
