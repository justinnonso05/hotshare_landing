"use client";

import { motion } from "framer-motion";

interface OsIconProps {
  hovered?: boolean;
  className?: string;
}

export function WindowsAnimatedIcon({ hovered = false, className = "h-9 w-9" }: OsIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      animate={hovered ? { scale: 1.08, rotate: -2 } : { scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
      aria-hidden="true"
    >
      {/* Top-Left Pane */}
      <motion.path
        d="M2.5 4.2L10.8 3V11.1H2.5V4.2Z"
        fill="currentColor"
        animate={hovered ? { x: -1, y: -1, opacity: 1 } : { x: 0, y: 0, opacity: 0.95 }}
        transition={{ duration: 0.25 }}
      />
      {/* Top-Right Pane */}
      <motion.path
        d="M12.2 2.8L21.5 1.5V11.1H12.2V2.8Z"
        fill="currentColor"
        animate={hovered ? { x: 1, y: -1, opacity: 1 } : { x: 0, y: 0, opacity: 0.95 }}
        transition={{ duration: 0.25, delay: 0.04 }}
      />
      {/* Bottom-Left Pane */}
      <motion.path
        d="M2.5 12.5H10.8V20.9L2.5 19.7V12.5Z"
        fill="currentColor"
        animate={hovered ? { x: -1, y: 1, opacity: 1 } : { x: 0, y: 0, opacity: 0.95 }}
        transition={{ duration: 0.25, delay: 0.08 }}
      />
      {/* Bottom-Right Pane */}
      <motion.path
        d="M12.2 12.5H21.5V22.5L12.2 21.1V12.5Z"
        fill="currentColor"
        animate={hovered ? { x: 1, y: 1, opacity: 1 } : { x: 0, y: 0, opacity: 0.95 }}
        transition={{ duration: 0.25, delay: 0.12 }}
      />
    </motion.svg>
  );
}

export function AndroidAnimatedIcon({ hovered = false, className = "h-9 w-9" }: OsIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      animate={hovered ? { y: -3, scale: 1.08 } : { y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 340, damping: 18 }}
      aria-hidden="true"
    >
      {/* Left Antenna */}
      <motion.path
        d="M7.6 5.6L5.8 2.6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        animate={hovered ? { rotate: -10 } : { rotate: 0 }}
        style={{ transformOrigin: "7.6px 5.6px" }}
        transition={{ duration: 0.25 }}
      />
      {/* Right Antenna */}
      <motion.path
        d="M16.4 5.6L18.2 2.6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        animate={hovered ? { rotate: 10 } : { rotate: 0 }}
        style={{ transformOrigin: "16.4px 5.6px" }}
        transition={{ duration: 0.25 }}
      />
      {/* Head Dome */}
      <path
        d="M4.2 13.5C4.2 8.7 7.7 5.2 12 5.2C16.3 5.2 19.8 8.7 19.8 13.5H4.2Z"
        fill="currentColor"
      />
      {/* Eyes */}
      <motion.circle
        cx="8.8"
        cy="10.2"
        r="1.15"
        className="fill-[var(--bg-raised)]"
        animate={hovered ? { scaleY: [1, 0.2, 1] } : { scaleY: 1 }}
        transition={{ duration: 0.35 }}
      />
      <motion.circle
        cx="15.2"
        cy="10.2"
        r="1.15"
        className="fill-[var(--bg-raised)]"
        animate={hovered ? { scaleY: [1, 0.2, 1] } : { scaleY: 1 }}
        transition={{ duration: 0.35 }}
      />
      {/* Subtle Base Accent */}
      <rect
        x="6"
        y="15.2"
        width="12"
        height="4.4"
        rx="2.2"
        fill="currentColor"
        opacity="0.88"
      />
    </motion.svg>
  );
}
