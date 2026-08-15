'use client';

import { motion } from 'framer-motion';

interface NeoNetLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

const sizeMap = {
  sm: { shield: 40, text: 14 },
  md: { shield: 60, text: 18 },
  lg: { shield: 90, text: 24 },
  xl: { shield: 120, text: 32 },
};

export default function NeoNetLogo({ size = 'md', showText = true }: NeoNetLogoProps) {
  const s = sizeMap[size];

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
        className="relative"
        style={{ width: s.shield, height: s.shield }}
      >
        <svg
          viewBox="0 0 120 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          width={s.shield}
          height={s.shield}
        >
          {/* Shield shape */}
          <motion.path
            d="M60 5 L110 30 L110 75 Q110 115 60 135 Q10 115 10 75 L10 30 Z"
            fill="url(#shieldGrad)"
            stroke="url(#strokeGrad)"
            strokeWidth="2.5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
          {/* Inner glow */}
          <motion.path
            d="M60 15 L100 35 L100 72 Q100 107 60 125 Q20 107 20 72 L20 35 Z"
            fill="url(#innerGlow)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          />
          {/* N letter */}
          <motion.text
            x="60"
            y="85"
            textAnchor="middle"
            fill="white"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="800"
            fontSize="52"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.4 }}
          >
            N
          </motion.text>
          {/* Glow effect */}
          <motion.ellipse
            cx="60"
            cy="80"
            rx="35"
            ry="20"
            fill="url(#neonGlow)"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.3, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          />
          <defs>
            <linearGradient id="shieldGrad" x1="10" y1="5" x2="110" y2="135">
              <stop offset="0%" stopColor="#0a1628" />
              <stop offset="100%" stopColor="#0d2137" />
            </linearGradient>
            <linearGradient id="strokeGrad" x1="10" y1="5" x2="110" y2="135">
              <stop offset="0%" stopColor="#00b4d8" />
              <stop offset="50%" stopColor="#00e5ff" />
              <stop offset="100%" stopColor="#0077b6" />
            </linearGradient>
            <radialGradient id="innerGlow" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#00b4d820" />
              <stop offset="100%" stopColor="#0a162800" />
            </radialGradient>
            <radialGradient id="neonGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00e5ff" />
              <stop offset="100%" stopColor="#00e5ff00" />
            </radialGradient>
          </defs>
        </svg>
      </motion.div>
      {showText && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.4 }}
          className="flex items-center gap-1.5"
        >
          <span
            className="font-bold tracking-wider"
            style={{ fontSize: s.text, color: '#00e5ff' }}
          >
            Neo
          </span>
          <span
            className="font-bold tracking-wider text-white"
            style={{ fontSize: s.text }}
          >
            Net
          </span>
        </motion.div>
      )}
    </div>
  );
}
