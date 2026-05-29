import React, { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TabId } from "../data/mockData";
import AppFooter from "../components/AppFooter";
import BottomNav from "../components/BottomNav";
import MobileHeader from "../components/MobileHeader";
import NotificationPanel from "../components/NotificationPanel";
import HomeTab from "../components/tabs/HomeTab";
import LoyaltyTab from "../components/tabs/LoyaltyTab";
import MenuTab from "../components/tabs/MenuTab";
import StoresTab from "../components/tabs/StoresTab";

const tabOrder: TabId[] = ["accueil", "menu", "fidelite", "carte"];

const MobileAppPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>("accueil");
  const [scrolled, setScrolled] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const directionRef = useRef(0);

  const handleTabChange = useCallback(
    (tab: TabId) => {
      const prevIdx = tabOrder.indexOf(activeTab);
      const nextIdx = tabOrder.indexOf(tab);
      directionRef.current = nextIdx > prevIdx ? 1 : -1;
      setActiveTab(tab);
      scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    },
    [activeTab]
  );

  const handleScroll = () => {
    if (scrollRef.current) {
      setScrolled(scrollRef.current.scrollTop > 20);
    }
  };

  const tabVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
    }),
  };

  const renderTab = () => {
    switch (activeTab) {
      case "accueil":
        return (
          <HomeTab
            onNavigateMenu={() => handleTabChange("menu")}
            onNavigateStores={() => handleTabChange("carte")}
            onNavigateLoyalty={() => handleTabChange("fidelite")}
          />
        );
      case "menu":
        return <MenuTab />;
      case "fidelite":
        return <LoyaltyTab />;
      case "carte":
        return <StoresTab />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0505] flex items-center justify-center p-0 sm:p-6">
      <div className="w-full max-w-md min-h-screen sm:min-h-0 sm:h-[844px] sm:rounded-[3rem] sm:border-[6px] sm:border-[#2A2A2A] sm:shadow-2xl sm:shadow-black/60 overflow-hidden relative bg-[#1A0A0A]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-b-2xl z-[80] hidden sm:block" />

        <div className="flex flex-col h-full min-h-screen sm:min-h-0 sm:h-full relative">
          <MobileHeader
            scrolled={scrolled}
            onNotifClick={() => setNotifOpen(true)}
          />

          <main
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto overflow-x-hidden pb-4"
          >
            <AnimatePresence mode="wait" custom={directionRef.current}>
              <motion.div
                key={activeTab}
                custom={directionRef.current}
                variants={tabVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="pt-2"
              >
                {renderTab()}
              </motion.div>
            </AnimatePresence>

            {activeTab === "accueil" && <AppFooter />}
          </main>

          <BottomNav active={activeTab} onChange={handleTabChange} />
        </div>

        <NotificationPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
      </div>
    </div>
  );
};

export default MobileAppPage;
