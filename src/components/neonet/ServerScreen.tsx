'use client';

import { motion } from 'framer-motion';
import { useNeoNetStore } from '@/lib/store';

export default function ServerScreen() {
  const { servers, selectedServer, setSelectedServer, setScreen, plan, connectVpn, vpnStatus, disconnectVpn } = useNeoNetStore();
  const isPremium = plan !== 'free';

  const handleSelect = (server: typeof servers[0]) => {
    if (server.premium && !isPremium) return;
    setSelectedServer(server);
    if (vpnStatus === 'connected') {
      disconnectVpn();
      setTimeout(() => connectVpn(server), 300);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col px-6 py-6"
      style={{ background: 'linear-gradient(180deg, #050d1a 0%, #0a1628 50%, #0d1f3c 100%)' }}
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => setScreen('main')}
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: '#0d1f3c', border: '1px solid #1a2e45' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-white">Серверы</h1>
      </div>

      {/* Search */}
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-2xl mb-6"
        style={{ background: '#0d1f3c', border: '1px solid #1a2e45' }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a7a9b" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="Поиск сервера..."
          className="bg-transparent outline-none text-sm flex-1 text-white placeholder:text-[#3a5a72]"
        />
      </div>

      {/* Server list */}
      <div className="flex-1 flex flex-col gap-2 overflow-y-auto max-h-[65vh] pb-4">
        {servers.map((server, i) => {
          const locked = server.premium && !isPremium;
          const isActive = selectedServer?.id === server.id;

          return (
            <motion.button
              key={server.id}
              onClick={() => handleSelect(server)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl text-left transition-all ${locked ? 'opacity-50' : ''}`}
              style={{
                background: isActive ? '#0d2440' : '#0a1628',
                border: `1px solid ${isActive ? '#00b4d860' : '#1a2e45'}`,
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              whileTap={{ scale: locked ? 1 : 0.98 }}
              disabled={locked}
            >
              <span className="text-3xl">{server.flag}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-white font-medium text-sm">{server.country}</p>
                  {server.premium && (
                    <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: '#ffab0020', color: '#ffab00' }}>
                      PRO
                    </span>
                  )}
                </div>
                <p className="text-xs mt-0.5" style={{ color: '#4a7a9b' }}>{server.city}</p>
              </div>
              {server.ping > 0 && (
                <div className="text-right">
                  <p className="text-xs font-medium" style={{ color: server.ping < 60 ? '#00e676' : server.ping < 100 ? '#ffab00' : '#ff5252' }}>
                    {server.ping}ms
                  </p>
                  {/* Load bar */}
                  <div className="w-16 h-1 rounded-full mt-1.5" style={{ background: '#1a2e45' }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${server.load}%`,
                        background: server.load < 50 ? '#00e676' : server.load < 75 ? '#ffab00' : '#ff5252',
                      }}
                    />
                  </div>
                </div>
              )}
              {locked && (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3a5a72" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              )}
              {isActive && (
                <motion.div
                  className="w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: '#00b4d830' }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="3" strokeLinecap="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Upgrade banner for free users */}
      {!isPremium && (
        <motion.div
          className="mt-4 p-4 rounded-2xl text-center"
          style={{ background: 'linear-gradient(135deg, #00b4d815, #0077b615)', border: '1px solid #00b4d830' }}
        >
          <p className="text-sm text-white font-medium">Разблокируйте все серверы</p>
          <p className="text-xs mt-1" style={{ color: '#5a8aa8' }}>Получите Premium доступ</p>
          <button
            onClick={() => setScreen('subscription')}
            className="mt-3 px-6 py-2 rounded-xl text-sm font-bold"
            style={{ background: 'linear-gradient(135deg, #00b4d8, #0077b6)', color: '#fff' }}
          >
            Улучшить
          </button>
        </motion.div>
      )}
    </div>
  );
}
