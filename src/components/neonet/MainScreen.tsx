'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useNeoNetStore } from '@/lib/store';
import { getTelegram } from '@/lib/telegram';
import NeoNetLogo from './NeoNetLogo';

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function NavButton({ icon, label, active, onClick }: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-1 min-w-[60px] transition-all"
    >
      {icon}
      <span className="text-xs" style={{ color: active ? '#00e5ff' : '#4a7a9b', fontWeight: active ? 600 : 400 }}>
        {label}
      </span>
    </button>
  );
}

export default function MainScreen() {
  const {
    vpnStatus,
    connectedServer,
    sessionTimeLeft,
    plan,
    bonusActive,
    bonusTimeLeft,
    usersOnline,
    protectedToday,
    setScreen,
    connectVpn,
    disconnectVpn,
    selectedServer,
    servers,
    tickSession,
    tickBonus,
    adWatched,
    isTelegram,
    userName,
  } = useNeoNetStore();

  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (vpnStatus !== 'connected') return;
    const interval = setInterval(() => {
      setElapsed((e) => e + 1);
      tickSession();
      tickBonus();
    }, 1000);
    return () => {
      clearInterval(interval);
      setElapsed(0);
    };
  }, [vpnStatus, tickSession, tickBonus]);

  const isPremium = plan !== 'free';
  const needsAd = plan === 'free' && !adWatched;

  const handleConnect = useCallback(() => {
    if (needsAd) {
      setScreen('ad-reward');
      return;
    }
    if (vpnStatus === 'connected' || vpnStatus === 'connecting') {
      disconnectVpn();
    } else {
      connectVpn(selectedServer || servers[0]);
    }
  }, [vpnStatus, selectedServer, servers, connectVpn, disconnectVpn, needsAd, setScreen]);

  const handleOpenInBrowser = () => {
    const tg = getTelegram();
    if (tg) {
      tg.openLink('https://neonetvpn-1k1u.vercel.app/');
    }
  };

  const statusColor = vpnStatus === 'connected' ? '#00e676' : vpnStatus === 'connecting' ? '#ffab00' : '#ff5252';
  const statusText = vpnStatus === 'connected' ? 'Подключено' : vpnStatus === 'connecting' ? 'Подключение...' : 'Отключено';

  return (
    <div
      className="min-h-screen flex flex-col px-6 pb-24 pt-6"
      style={{ background: 'linear-gradient(180deg, #050d1a 0%, #0a1628 40%, #0d1f3c 100%)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <NeoNetLogo size="sm" showText={true} />
        <div className="flex items-center gap-2">
          {/* Open in browser button (Telegram only) */}
          {isTelegram && (
            <button
              onClick={handleOpenInBrowser}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs"
              style={{ background: '#0d1f3c', color: '#5a8aa8', border: '1px solid #1a3a52' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5a8aa8" strokeWidth="2" strokeLinecap="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </button>
          )}
          <button
            onClick={() => setScreen('subscription')}
          >
            {isPremium ? (
              <span
                className="text-xs font-bold px-3 py-1 rounded-full"
                style={{ background: '#00b4d820', color: '#00e5ff', border: '1px solid #00b4d840' }}
              >
                PREMIUM
              </span>
            ) : (
              <span
                className="text-xs font-bold px-3 py-1 rounded-full"
                style={{ background: '#1a2e45', color: '#5a8aa8', border: '1px solid #1a3a52' }}
              >
                БЕСПЛАТНО
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Connection ring */}
      <div className="flex-1 flex flex-col items-center justify-center -mt-4">
        <div className="relative" style={{ width: 240, height: 240 }}>
          {/* Outer glow ring */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              border: `2px solid ${statusColor}20`,
              boxShadow: vpnStatus === 'connected' ? `0 0 60px ${statusColor}30, inset 0 0 60px ${statusColor}10` : 'none',
            }}
            animate={vpnStatus === 'connected' ? {
              boxShadow: [
                `0 0 60px ${statusColor}20, inset 0 0 60px ${statusColor}05`,
                `0 0 80px ${statusColor}40, inset 0 0 60px ${statusColor}15`,
                `0 0 60px ${statusColor}20, inset 0 0 60px ${statusColor}05`,
              ],
            } : {}}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          />

          {/* Progress ring (free mode timer) */}
          {!isPremium && vpnStatus === 'connected' && !bonusActive && (
            <svg className="absolute inset-0 -rotate-90" width="240" height="240">
              <circle
                cx="120" cy="120" r="115"
                fill="none"
                stroke="#1a2e45"
                strokeWidth="2"
              />
              <circle
                cx="120" cy="120" r="115"
                fill="none"
                stroke={statusColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 115}`}
                strokeDashoffset={`${2 * Math.PI * 115 * (1 - sessionTimeLeft / 3600)}`}
                style={{ transition: 'stroke-dashoffset 1s linear' }}
              />
            </svg>
          )}

          {/* Bonus ring */}
          {bonusActive && (
            <svg className="absolute inset-0 -rotate-90" width="240" height="240">
              <circle cx="120" cy="120" r="115" fill="none" stroke="#1a2e45" strokeWidth="2" />
              <circle
                cx="120" cy="120" r="115"
                fill="none" stroke="#ffab00" strokeWidth="2" strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 115}`}
                strokeDashoffset={`${2 * Math.PI * 115 * (1 - bonusTimeLeft / 10800)}`}
                style={{ transition: 'stroke-dashoffset 1s linear' }}
              />
            </svg>
          )}

          {/* Inner circle (connect button) */}
          <motion.button
            onClick={handleConnect}
            className="absolute rounded-full flex flex-col items-center justify-center"
            style={{
              inset: 20,
              background: vpnStatus === 'connected'
                ? 'radial-gradient(circle, #0a2010 0%, #071510 100%)'
                : vpnStatus === 'connecting'
                ? 'radial-gradient(circle, #1a1a00 0%, #0d1f3c 100%)'
                : 'radial-gradient(circle, #0d1f3c 0%, #0a1628 100%)',
              border: `2px solid ${vpnStatus === 'connected' ? '#00e67640' : vpnStatus === 'connecting' ? '#ffab0040' : '#1a3a52'}`,
            }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Power icon */}
            <motion.svg
              width="48" height="48" viewBox="0 0 24 24" fill="none"
              stroke={statusColor}
              strokeWidth="2" strokeLinecap="round"
              animate={vpnStatus === 'connecting' ? { opacity: [1, 0.4, 1] } : {}}
              transition={{ repeat: Infinity, duration: 1.2 }}
            >
              <path d="M12 2v10" />
              <path d="M18.4 6.6a9 9 0 1 1-12.8 0" />
            </motion.svg>

            <motion.p
              className="mt-2 text-sm font-semibold"
              style={{ color: statusColor }}
              animate={vpnStatus === 'connecting' ? { opacity: [1, 0.5, 1] } : {}}
              transition={{ repeat: Infinity, duration: 1.2 }}
            >
              {statusText}
            </motion.p>

            {vpnStatus === 'connected' && (
              <p className="mt-1 text-xs" style={{ color: '#4a7a9b' }}>
                {formatTime(elapsed)}
              </p>
            )}
          </motion.button>
        </div>

        {/* Server info */}
        <motion.button
          onClick={() => setScreen('servers')}
          className="mt-8 flex items-center gap-3 px-5 py-3 rounded-2xl transition-all"
          style={{ background: '#0d1f3c', border: '1px solid #1a2e45' }}
          whileTap={{ scale: 0.97 }}
        >
          <span className="text-2xl">
            {connectedServer?.flag || selectedServer?.flag || '\uD83C\uDF10'}
          </span>
          <div className="text-left">
            <p className="text-white font-medium text-sm">
              {connectedServer?.country || selectedServer?.country || 'Авто'}
              {connectedServer?.city && ` • ${connectedServer.city}`}
            </p>
            <p className="text-xs" style={{ color: '#4a7a9b' }}>
              {connectedServer?.ping
                ? `Ping: ${connectedServer.ping}ms`
                : 'Автоматический выбор'}
            </p>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4a7a9b" strokeWidth="2" strokeLinecap="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </motion.button>

        {/* Free mode info */}
        {plan === 'free' && vpnStatus === 'connected' && !bonusActive && (
          <motion.p
            className="mt-3 text-xs text-center"
            style={{ color: '#ffab00' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Осталось: {formatTime(sessionTimeLeft)}
          </motion.p>
        )}

        {/* Bonus active */}
        {bonusActive && (
          <motion.div
            className="mt-3 flex items-center gap-2"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-xs px-2 py-1 rounded-lg" style={{ background: '#ffab0020', color: '#ffab00' }}>
              Бонус: {formatTime(bonusTimeLeft)}
            </span>
          </motion.div>
        )}
      </div>

      {/* Stats */}
      <div className="flex gap-3 mt-4">
        <div className="flex-1 rounded-xl p-3 text-center" style={{ background: '#0a162880', border: '1px solid #1a2e4540' }}>
          <p className="text-lg font-bold" style={{ color: '#00e5ff' }}>
            {usersOnline.toLocaleString('ru')}
          </p>
          <p className="text-xs" style={{ color: '#4a7a9b' }}>Онлайн</p>
        </div>
        <div className="flex-1 rounded-xl p-3 text-center" style={{ background: '#0a162880', border: '1px solid #1a2e4540' }}>
          <p className="text-lg font-bold text-white">
            {(protectedToday / 1000).toFixed(0)}K
          </p>
          <p className="text-xs" style={{ color: '#4a7a9b' }}>Защищено сегодня</p>
        </div>
      </div>

      {/* Bottom navigation */}
      <div
        className="fixed bottom-0 left-0 right-0 flex items-center justify-around py-4 px-4"
        style={{
          background: 'linear-gradient(180deg, #0d1f3c00 0%, #0a1628 20%, #0a1628 100%)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <NavButton icon={
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={vpnStatus === 'connected' ? '#00e5ff' : '#4a7a9b'} strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
        } label="Главная" active />

        <NavButton
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4a7a9b" strokeWidth="2" strokeLinecap="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              <circle cx="9" cy="10" r="1" fill="#4a7a9b" stroke="none" />
              <circle cx="12" cy="10" r="1" fill="#4a7a9b" stroke="none" />
              <circle cx="15" cy="10" r="1" fill="#4a7a9b" stroke="none" />
            </svg>
          }
          label="Чат"
          onClick={() => setScreen('chat')}
        />

        <NavButton
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4a7a9b" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          }
          label="Серверы"
          onClick={() => setScreen('servers')}
        />

        <NavButton
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4a7a9b" strokeWidth="2" strokeLinecap="round">
              <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          }
          label="Настройки"
          onClick={() => setScreen('settings')}
        />

        <NavButton
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4a7a9b" strokeWidth="2" strokeLinecap="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          }
          label="Профиль"
          onClick={() => setScreen('profile')}
        />
      </div>
    </div>
  );
}
