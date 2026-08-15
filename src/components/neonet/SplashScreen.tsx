'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NeoNetLogo from './NeoNetLogo';
import { useNeoNetStore } from '@/lib/store';

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  w: (i * 7 % 4) + 1,
  h: (i * 5 % 3) + 1,
  x: (i * 37) % 100,
  y: (i * 53) % 100,
}));

export default function SplashScreen() {
  const setScreen = useNeoNetStore((s) => s.setScreen);
  const isAuthenticated = useNeoNetStore((s) => s.isAuthenticated);

  useEffect(() => {
    const timer = setTimeout(() => {
      setScreen(isAuthenticated ? 'main' : 'onboarding');
    }, 2800);
    return () => clearTimeout(timer);
  }, [setScreen, isAuthenticated]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center"
        style={{ background: 'linear-gradient(180deg, #050d1a 0%, #0a1628 50%, #0d1f3c 100%)' }}
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Background particles */}
        <div className="absolute inset-0 overflow-hidden">
          {PARTICLES.map((p, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: p.w,
                height: p.h,
                background: '#00e5ff',
                left: `${p.x}%`,
                top: `${p.y}%`,
                opacity: 0.3,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.1, 0.5, 0.1],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        <NeoNetLogo size="xl" />

        <motion.p
          className="mt-6 text-sm tracking-widest"
          style={{ color: '#4a7a9b' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          ЗАЩИТА • СКОРОСТЬ • СВОБОДА
        </motion.p>

        <motion.div
          className="mt-10 flex gap-1.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: '#00e5ff' }}
              animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
