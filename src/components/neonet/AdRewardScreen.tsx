'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNeoNetStore } from '@/lib/store';

export default function AdRewardScreen() {
  const { setScreen, setAdWatched, activateBonus, connectVpn, selectedServer, servers } = useNeoNetStore();
  const [showBonus, setShowBonus] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const handleWatchAd = () => {
    // Simulate watching a short ad
    setCountdown(3);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setShowBonus(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleShortAd = () => {
    setAdWatched(true);
    connectVpn(selectedServer || servers[0]);
    setScreen('main');
  };

  const handleLongAd = () => {
    setAdWatched(true);
    activateBonus();
    connectVpn(selectedServer || servers[0]);
    setScreen('main');
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-10"
      style={{ background: 'linear-gradient(180deg, #050d1a 0%, #0a1628 50%, #0d1f3c 100%)' }}
    >
      {!showBonus ? (
        <motion.div
          className="flex flex-col items-center gap-6 w-full max-w-sm"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{ background: '#0d1f3c', border: '1px solid #1a3a52' }}
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </div>

          <div className="text-center">
            <h2 className="text-xl font-bold text-white">Посмотрите рекламу</h2>
            <p className="text-sm mt-2" style={{ color: '#5a8aa8' }}>
              Чтобы начать VPN-сессию, посмотрите короткий ролик
            </p>
          </div>

          {countdown > 0 ? (
            <motion.div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{ background: '#0d1f3c', border: '2px solid #00b4d8' }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
            >
              <span className="text-2xl font-bold" style={{ color: '#00e5ff' }}>{countdown}</span>
            </motion.div>
          ) : (
            <button
              onClick={handleWatchAd}
              className="w-full py-4 rounded-2xl text-base font-bold"
              style={{
                background: 'linear-gradient(135deg, #00b4d8, #0077b6)',
                color: '#fff',
                boxShadow: '0 4px 20px #00b4d840',
              }}
            >
              Смотреть рекламу
            </button>
          )}

          <button
            onClick={() => setScreen('main')}
            className="text-sm"
            style={{ color: '#3a5a72' }}
          >
            Назад
          </button>
        </motion.div>
      ) : (
        <motion.div
          className="flex flex-col items-center gap-6 w-full max-w-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{ background: '#00b4d815', border: '2px solid #00b4d840' }}
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 0.5 }}
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </motion.div>

          <h2 className="text-xl font-bold text-white">Реклама просмотрена!</h2>

          <div className="w-full flex flex-col gap-3">
            <button
              onClick={handleShortAd}
              className="w-full py-4 rounded-2xl text-base font-bold"
              style={{
                background: 'linear-gradient(135deg, #00b4d8, #0077b6)',
                color: '#fff',
                boxShadow: '0 4px 20px #00b4d840',
              }}
            >
              Начать 1 час VPN
            </button>

            <div
              className="w-full rounded-2xl p-4 text-center"
              style={{ background: '#ffab0015', border: '1px solid #ffab0030' }}
            >
              <p className="text-sm font-medium" style={{ color: '#ffab00' }}>
                Смотрите длинный ролик
              </p>
              <p className="text-xs mt-1" style={{ color: '#b38600' }}>
                и получите 3 часа Premium без рекламы!
              </p>
              <button
                onClick={handleLongAd}
                className="mt-3 px-6 py-2.5 rounded-xl text-sm font-bold"
                style={{ background: '#ffab00', color: '#050d1a' }}
              >
                Смотреть за 3 часа
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
