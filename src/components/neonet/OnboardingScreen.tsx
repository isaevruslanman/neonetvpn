'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useNeoNetStore } from '@/lib/store';
import NeoNetLogo from './NeoNetLogo';

const slides = [
  {
    icon: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="35" stroke="#00e5ff" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M25 40 L35 50 L55 30" stroke="#00e5ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Безопасность',
    desc: 'Ваш трафик надёжно зашифрован military-grade шифрованием. Никто не увидит ваши данные.',
  },
  {
    icon: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="20" stroke="#00e5ff" strokeWidth="2" />
        <path d="M40 25 L40 40 L50 45" stroke="#00e5ff" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M15 40 A25 25 0 0 1 65 40" stroke="#00e5ff" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.5" />
        <path d="M15 40 A25 25 0 0 0 65 40" stroke="#00e5ff" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.5" />
      </svg>
    ),
    title: 'Мгновенное подключение',
    desc: 'Одно нажатие — и вы защищены. Автоматический выбор самого быстрого сервера.',
  },
  {
    icon: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
        <rect x="15" y="20" width="50" height="35" rx="4" stroke="#00e5ff" strokeWidth="2" />
        <path d="M25 35 L35 35" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" />
        <path d="M25 42 L45 42" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" />
        <path d="M25 49 L40 49" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" />
        <circle cx="55" cy="45" r="12" fill="#0a1628" stroke="#00e5ff" strokeWidth="2" />
        <path d="M50 45 L53 48 L60 41" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Без рекламы в Premium',
    desc: 'Оцените полную свободу: без рекламы, без ограничений. Выбор серверов по всему миру.',
  },
];

export default function OnboardingScreen() {
  const { onboardingStep, setOnboardingStep, setScreen } = useNeoNetStore();

  const isLast = onboardingStep === slides.length - 1;
  const isFirst = onboardingStep === 0;

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-between px-6 py-12"
      style={{ background: 'linear-gradient(180deg, #050d1a 0%, #0a1628 50%, #0d1f3c 100%)' }}
    >
      {/* Skip button */}
      {!isLast && (
        <div className="w-full flex justify-end">
          <button
            onClick={() => setScreen('auth')}
            className="text-sm px-4 py-2 rounded-full transition-colors"
            style={{ color: '#4a7a9b' }}
          >
            Пропустить
          </button>
        </div>
      )}
      {isLast && <div />}

      {/* Slide content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-8 w-full max-w-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={onboardingStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center gap-8 w-full text-center"
          >
            <motion.div
              className="flex items-center justify-center"
              style={{
                width: 140,
                height: 140,
                borderRadius: '50%',
                background: 'radial-gradient(circle, #00b4d815 0%, transparent 70%)',
              }}
            >
              {slides[onboardingStep].icon}
            </motion.div>

            <h2 className="text-2xl font-bold text-white">
              {slides[onboardingStep].title}
            </h2>

            <p className="text-base leading-relaxed" style={{ color: '#8bacc4' }}>
              {slides[onboardingStep].desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom section */}
      <div className="w-full max-w-sm flex flex-col items-center gap-6">
        {/* Dots */}
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <motion.div
              key={i}
              className="rounded-full"
              style={{
                width: i === onboardingStep ? 24 : 8,
                height: 8,
                background: i === onboardingStep ? '#00e5ff' : '#1a3a52',
              }}
              layout
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 w-full">
          {!isFirst && (
            <button
              onClick={() => setOnboardingStep(onboardingStep - 1)}
              className="flex-1 py-3.5 rounded-2xl text-base font-semibold transition-all"
              style={{
                background: '#0d1f3c',
                color: '#00e5ff',
                border: '1px solid #1a3a52',
              }}
            >
              Назад
            </button>
          )}
          <button
            onClick={() => {
              if (isLast) {
                setScreen('auth');
              } else {
                setOnboardingStep(onboardingStep + 1);
              }
            }}
            className="flex-1 py-3.5 rounded-2xl text-base font-bold transition-all"
            style={{
              background: 'linear-gradient(135deg, #00b4d8, #0077b6)',
              color: '#fff',
              boxShadow: '0 4px 20px #00b4d840',
            }}
          >
            {isLast ? 'Начать' : 'Далее'}
          </button>
        </div>

        {!isLast && (
          <NeoNetLogo size="sm" showText={false} />
        )}
      </div>
    </div>
  );
}
