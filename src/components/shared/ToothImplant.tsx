"use client";

import { motion } from "framer-motion";

/** Stylized ceramic crown + titanium implant matching Dentiva hero */
export function ToothImplant({ className = "" }: { className?: string }) {
  return (
    <motion.div
      className={`relative ${className}`}
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg
        viewBox="0 0 280 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-[0_35px_55px_rgba(20,60,90,0.28)]"
        aria-hidden
      >
        <defs>
          <linearGradient id="crown" x1="60" y1="20" x2="220" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="0.45" stopColor="#f4f7fa" />
            <stop offset="1" stopColor="#dfe7ef" />
          </linearGradient>
          <linearGradient id="crownSide" x1="40" y1="80" x2="240" y2="180" gradientUnits="userSpaceOnUse">
            <stop stopColor="#e8eef4" />
            <stop offset="1" stopColor="#c9d4e0" />
          </linearGradient>
          <linearGradient id="metal" x1="110" y1="190" x2="170" y2="400" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f5f7f9" />
            <stop offset="0.25" stopColor="#c5ccd4" />
            <stop offset="0.55" stopColor="#8b949e" />
            <stop offset="0.8" stopColor="#d0d5db" />
            <stop offset="1" stopColor="#6b737c" />
          </linearGradient>
          <linearGradient id="thread" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#aeb6bf" />
            <stop offset="0.5" stopColor="#eceff2" />
            <stop offset="1" stopColor="#7a828b" />
          </linearGradient>
          <filter id="soft" x="-20%" y="-10%" width="140%" height="130%">
            <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#1a4a6a" floodOpacity="0.22" />
          </filter>
          <radialGradient id="shine" cx="0.35" cy="0.25" r="0.55">
            <stop stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Implant screw */}
        <g filter="url(#soft)">
          <path
            d="M118 195 C118 195 112 210 112 230 L112 380 C112 395 128 408 140 408 C152 408 168 395 168 380 L168 230 C168 210 162 195 162 195 Z"
            fill="url(#metal)"
          />
          {/* Threads */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
            <ellipse
              key={i}
              cx="140"
              cy={220 + i * 16}
              rx={26 - i * 0.35}
              ry="4.5"
              fill="url(#thread)"
              opacity={0.85}
            />
          ))}
          {/* Tip */}
          <path d="M112 378 L140 412 L168 378 Z" fill="#6a727b" />
          <path d="M124 378 L140 400 L156 378 Z" fill="#d7dce2" opacity="0.5" />
        </g>

        {/* Ceramic crown */}
        <g filter="url(#soft)">
          <path
            d="M70 95
               C70 45 100 18 140 18
               C180 18 210 45 210 95
               C210 130 205 155 198 175
               C190 198 175 205 140 205
               C105 205 90 198 82 175
               C75 155 70 130 70 95 Z"
            fill="url(#crown)"
          />
          {/* Side depth */}
          <path
            d="M82 175 C90 198 105 205 140 205 C175 205 190 198 198 175
               C198 175 195 190 185 198 C170 210 155 212 140 212
               C125 212 110 210 95 198 C85 190 82 175 82 175 Z"
            fill="url(#crownSide)"
            opacity="0.7"
          />
          {/* Occlusal grooves */}
          <path
            d="M100 70 C120 85 160 85 180 70"
            stroke="#c5d0db"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            opacity="0.55"
          />
          <path
            d="M110 95 C125 108 155 108 170 95"
            stroke="#c5d0db"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.4"
          />
          {/* Highlight */}
          <ellipse cx="112" cy="70" rx="28" ry="40" fill="url(#shine)" />
        </g>

        {/* Abutment ring */}
        <ellipse cx="140" cy="200" rx="34" ry="10" fill="#b8c0c9" />
        <ellipse cx="140" cy="197" rx="30" ry="7" fill="#e8ecf0" />
      </svg>
    </motion.div>
  );
}
