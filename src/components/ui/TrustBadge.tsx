"use client";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import IconCircle from "./IconCircle";

const transition = { duration: 0.36, ease: "easeInOut" } as const;
// 22px / 38px = the icon circle's radius / centre (px-4 + size-11).
const fill = {
  rest: { clipPath: "circle(22px at 38px 50%)" },
  hover: { clipPath: "circle(260px at 38px 50%)" },
};
const label = { rest: { color: "var(--color-text-primary)" }, hover: { color: "var(--color-neutral-white)" } };
const caption = { rest: { color: "var(--color-text-secondary)" }, hover: { color: "var(--color-neutral-white)" } };

// Hover: the icon circle's colour spreads out to fill the badge and the text turns white.
// Plays even with the OS "reduce motion" setting on (client's choice).
export default function TrustBadge({ icon, label: title, description }: { icon?: ReactNode; label: string; description?: string }) {
  return (
    <motion.div initial="rest" whileHover="hover" animate="rest" className="relative isolate flex w-full items-center sm:inline-flex sm:w-auto gap-3 overflow-hidden rounded-[3px] bg-bg-surface px-4 py-3">
      <motion.span aria-hidden variants={fill} transition={transition} className="absolute inset-0 -z-10 bg-bg-accent" />
      <IconCircle color="turquoise">{icon}</IconCircle>
      <span className="flex flex-col whitespace-nowrap">
        <motion.span variants={label} transition={transition} className="type-body-bold">{title}</motion.span>
        {description && <motion.span variants={caption} transition={transition} className="type-caption">{description}</motion.span>}
      </span>
    </motion.div>
  );
}
