'use client';

import { motion } from 'framer-motion';
import { useNeoNetStore } from '@/lib/store';
import { isTelegramEnv } from '@/lib/telegram';
import NeoNetLogo from './NeoNetLogo';

export default function AuthScreen() {
  const { login, setScreen, isTelegram } = useNeoNetStore();

  const handleAnonymous = () => {
    login('anonymous', 'Пользователь', '');
    setScreen('subscription');
  };

  // If opened in Telegram, show auto-login
  if (isTelegram) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-6"
        style={{ background: 'linear-gradient(180deg, #050d1a 0%, #0a1628 50%, #0d1f3c 100%)' }}
      >
        <NeoNetLogo size="lg" />
        <motion.div className="mt-8 flex items-center gap-2">
          <motion.div
            className="w-5 h-5 border-2 rounded-full"
            style={{ borderColor: '#00e5ff transparent #00e5ff transparent' }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
          />
          <span className="text-sm" style={{ color: '#5a8aa8' }}>Вход через Telegram...</span>
        </motion.div>
      </div>
    );
  }

  // Browser mode: anonymous only
  return (
    <div
      className="min-h-screen flex flex-col items-center px-6 py-12"
      style={{ background: 'linear-gradient(180deg, #050d1a 0%, #0a1628 50%, #0d1f3c 100%)' }}
    >
      <div className="flex-1 flex flex-col items-center justify-center gap-8 w-full max-w-sm">
        <NeoNetLogo size="lg" />

        <motion.h1
          className="text-2xl font-bold text-white"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Добро пожаловать
        </motion.h1>

        <p className="text-center text-sm" style={{ color: '#5a8aa8' }}>
          Откройте приложение через Telegram для полного функционала
        </p>

        <div className="w-full flex flex-col gap-3 mt-4">
          <motion.button
            onClick={handleAnonymous}
            className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl text-base font-semibold transition-all"
            style={{
              background: '#0d1f3c',
              color: '#fff',
              border: '1px solid #1a3a52',
            }}
            whileTap={{ scale: 0.97 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Продолжить без аккаунта
          </motion.button>
        </div>

        <div className="flex items-center gap-2 mt-2 px-4 py-3 rounded-xl" style={{ background: '#0d1f3c', border: '1px solid #1a2e45' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5a8aa8" strokeWidth="2" strokeLinecap="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <p className="text-xs" style={{ color: '#5a8aa8' }}>
            Для входа с аккаунтом Telegram откройте{' '}
            <span style={{ color: '#00b4d8' }}>t.me/NeoNetVpnbot/NeoNet</span>
          </p>
        </div>
      </div>

      <p className="mt-8 text-xs text-center" style={{ color: '#3a5a72' }}>
        Нажимая кнопку, вы соглашаетесь с{' '}
        <span style={{ color: '#00b4d8' }}>Условиями использования</span>
        {' '}и{' '}
        <span style={{ color: '#00b4d8' }}>Политикой конфиденциальности</span>
      </p>
    </div>
  );
}
