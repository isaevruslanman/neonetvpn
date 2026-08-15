'use client';

import { motion } from 'framer-motion';
import { useNeoNetStore } from '@/lib/store';

export default function ProfileScreen() {
  const { setScreen, userName, userEmail, userAvatar, authMethod, plan, telegramUser, setPlan, logout } = useNeoNetStore();
  const isPremium = plan !== 'free';

  const planLabel = plan === 'yearly' ? 'Годовая' : plan === 'monthly' ? 'Месячная' : plan === 'trial' ? 'Пробный период' : 'Бесплатный';
  const authLabel = authMethod === 'google' ? 'Google' : authMethod === 'apple' ? 'Apple' : authMethod === 'telegram' ? 'Telegram' : 'Без аккаунта';

  return (
    <div
      className="min-h-screen flex flex-col px-6 py-6"
      style={{ background: 'linear-gradient(180deg, #050d1a 0%, #0a1628 50%, #0d1f3c 100%)' }}
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => setScreen('main')}
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: '#0d1f3c', border: '1px solid #1a2e45' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-white">Профиль</h1>
      </div>

      {/* Avatar */}
      <div className="flex flex-col items-center gap-4 mb-8">
        {(userAvatar || telegramUser?.photo_url) ? (
          <img
            src={userAvatar || telegramUser?.photo_url || ''}
            alt="Avatar"
            className="w-20 h-20 rounded-full object-cover"
            style={{ border: '2px solid #00b4d840' }}
          />
        ) : (
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold"
            style={{ background: 'linear-gradient(135deg, #00b4d8, #0077b6)', color: '#fff' }}
          >
            {userName.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="text-center">
          <p className="text-white font-semibold text-lg">{userName}</p>
          {userEmail && <p className="text-xs mt-1" style={{ color: '#5a8aa8' }}>{userEmail}</p>}
          <p className="text-xs mt-1" style={{ color: '#4a7a9b' }}>
            Вход через {authLabel}
          </p>
        </div>
      </div>

      {/* Plan card */}
      <motion.div
        className="rounded-2xl p-5 mb-6"
        style={{
          background: isPremium
            ? 'linear-gradient(135deg, #00b4d815, #0077b615)'
            : '#0a1628',
          border: `1px solid ${isPremium ? '#00b4d840' : '#1a2e45'}`,
        }}
      >
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-semibold" style={{ color: '#4a7a9b' }}>ТЕКУЩИЙ ПЛАН</p>
          {isPremium && (
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: '#00b4d820', color: '#00e5ff' }}>
              АКТИВЕН
            </span>
          )}
        </div>
        <p className="text-white font-bold text-lg">{planLabel}</p>
        {!isPremium && (
          <button
            onClick={() => setScreen('subscription')}
            className="w-full mt-4 py-3 rounded-xl text-sm font-bold"
            style={{ background: 'linear-gradient(135deg, #00b4d8, #0077b6)', color: '#fff' }}
          >
            Получить Premium
          </button>
        )}
      </motion.div>

      {/* Menu items */}
      <div className="flex flex-col gap-2">
        <ProfileMenuItem icon={
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        } label="Политика конфиденциальности" />

        <ProfileMenuItem icon={
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
        } label="Условия использования" />

        <ProfileMenuItem icon={
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <circle cx="12" cy="17" r="0.5" />
          </svg>
        } label="Помощь и поддержка" />

        <button
          onClick={logout}
          className="w-full flex items-center gap-4 p-4 rounded-2xl transition-all"
          style={{ background: '#0a1628', border: '1px solid #1a2e4540' }}
        >
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#ff525215' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff5252" strokeWidth="2" strokeLinecap="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </div>
          <p className="text-sm font-medium" style={{ color: '#ff5252' }}>Выйти из аккаунта</p>
        </button>
      </div>
    </div>
  );
}

function ProfileMenuItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div
      className="flex items-center gap-4 p-4 rounded-2xl"
      style={{ background: '#0a1628', border: '1px solid #1a2e4540' }}
    >
      <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#0d1f3c' }}>
        {icon}
      </div>
      <p className="text-sm font-medium text-white flex-1">{label}</p>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3a5a72" strokeWidth="2" strokeLinecap="round">
        <path d="M9 18l6-6-6-6" />
      </svg>
    </div>
  );
}