"use client";
import { motion } from "framer-motion";

export default function HoverSwapButton({ label, className }) {
  return (
    <motion.button
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileTap={{ scale: 0.95 }}
      className={`relative overflow-hidden rounded-[15px] px-4 py-3 text-sm font-medium cursor-pointer ${className}`}
    >
      <span className="relative inline-flex overflow-hidden">
        <span className="invisible inline-flex items-center justify-center gap-2">
          {label}
        </span>

        <motion.span
          variants={{
            rest: { y: "0%", opacity: 1 },
            hover: { y: "-100%", opacity: 0 },
          }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="absolute inset-0 inline-flex items-center justify-center gap-2"
        >
          {label}
        </motion.span>

        <motion.span
          variants={{
            rest: { y: "100%", opacity: 0 },
            hover: { y: "0%", opacity: 1 },
          }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="absolute inset-0 inline-flex items-center justify-center gap-2"
        >
          {label}
        </motion.span>
      </span>
    </motion.button>
  );
}
