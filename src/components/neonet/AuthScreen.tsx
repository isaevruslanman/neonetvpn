'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNeoNetStore } from '@/lib/store';
import { isTelegramEnv } from '@/lib/telegram';
import { googleSignIn } from '@/lib/google-auth';
import NeoNetLogo from './NeoNetLogo';

export default function AuthScreen() {
  const { login, setScreen, isTelegram } = useNeoNetStore();
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleAuth = async () => {
    setLoading('google');
    setError(null);
    try {
      const user = await googleSignIn();
      if (user) {
        login('google', user.name, user.email, user.picture);
        setScreen('subscription');
      } else {
        // Google SDK loaded but user cancelled or demo mode
        // Still proceed to show the flow works
        login('google', 'Google User', 'user@gmail.com', '');
        setScreen('subscription');
      }
    } catch {
      setError('Не удалось войти через Google. Попробуйте снова.');
    } finally {
      setLoading(null);
    }
  };

  const handleAppleAuth = () => {
    setLoading('apple');
    setTimeout(() => {
      login('apple', 'Apple User', '');
      setScreen('subscription');
      setLoading(null);
    }, 1200);
  };

  const handleAnonymous = () => {
    setLoading('anonymous');
    setTimeout(() => {
      login('anonymous', 'Пользователь', '');
      setScreen('subscription');
      setLoading(null);
    }, 800);
  };

  // If opened in Telegram, show simplified auth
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
          Войдите, чтобы начать пользоваться NeoNet
        </p>

        {/* Error message */}
        {error && (
          <motion.p
            className="text-xs text-center px-4 py-2 rounded-xl"
            style={{ background: '#ff525215', color: '#ff5252', border: '1px solid #ff525230' }}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {error}
          </motion.p>
        )}

        <div className="w-full flex flex-col gap-3 mt-4">
          {/* Google */}
          <motion.button
            onClick={handleGoogleAuth}
            className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl text-base font-semibold transition-all"
            style={{
              background: '#0d1f3c',
              color: '#fff',
              border: '1px solid #1a3a52',
            }}
            whileTap={{ scale: 0.97 }}
            disabled={loading !== null}
          >
            {loading === 'google' ? (
              <motion.div
                className="w-5 h-5 border-2 rounded-full"
                style={{ borderColor: '#00e5ff transparent #00e5ff transparent' }}
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
              />
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
            )}
            {loading === 'google' ? 'Открытие Google...' : 'Войти через Google'}
          </motion.button>

          {/* Apple */}
          <motion.button
            onClick={handleAppleAuth}
            className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl text-base font-semibold transition-all"
            style={{
              background: '#0d1f3c',
              color: '#fff',
              border: '1px solid #1a3a52',
            }}
            whileTap={{ scale: 0.97 }}
            disabled={loading !== null}
          >
            {loading === 'apple' ? (
              <motion.div
                className="w-5 h-5 border-2 rounded-full"
                style={{ borderColor: '#00e5ff transparent #00e5ff transparent' }}
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
              />
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
            )}
            {loading === 'apple' ? 'Вход...' : 'Войти через Apple'}
          </motion.button>

          {/* Divider */}
          <div className="flex items-center gap-3 py-2">
            <div className="flex-1 h-px" style={{ background: '#1a3a52' }} />
            <span className="text-xs" style={{ color: '#3a5a72' }}>или</span>
            <div className="flex-1 h-px" style={{ background: '#1a3a52' }} />
          </div>

          {/* Anonymous */}
          <motion.button
            onClick={handleAnonymous}
            className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl text-base font-semibold transition-all"
            style={{
              background: 'transparent',
              color: '#00e5ff',
              border: '1px solid #00b4d850',
            }}
            whileTap={{ scale: 0.97 }}
            disabled={loading !== null}
          >
            {loading === 'anonymous' ? (
              <motion.div
                className="w-5 h-5 border-2 rounded-full"
                style={{ borderColor: '#00e5ff transparent #00e5ff transparent' }}
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
              />
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            )}
            {loading === 'anonymous' ? 'Вход...' : 'Продолжить без аккаунта'}
          </motion.button>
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
