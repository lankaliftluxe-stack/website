"use client";
import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "../ui/Icon";

// Mobile header: logo + menu button. The panel fades up over the page below (absolute, so the hero is not pushed down)
// and closes when a link inside it is tapped.
export default function MobileMenu({ logo, children }: { logo: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <div className="flex items-center justify-between px-5 py-2.5">
        {logo}
        <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="cursor-pointer">
          <Icon name="menu" size={28} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={() => setOpen(false)}
            className="absolute inset-x-0 top-full z-50 flex flex-col gap-1 border-b border-border-default bg-bg-page px-5 py-4 shadow-lg"
          >
            {children}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
