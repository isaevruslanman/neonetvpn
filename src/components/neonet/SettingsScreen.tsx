'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNeoNetStore } from '@/lib/store';

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className="w-11 h-6 rounded-full transition-all relative"
      style={{
        background: value ? '#00b4d8' : '#1a2e45',
        border: value ? 'none' : '1px solid #2a4a65',
      }}
    >
      <motion.div
        className="rounded-full bg-white absolute"
        style={{ width: 18, height: 18, top: 2 }}
        animate={{ left: value ? 22 : 3 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </button>
  );
}

function SettingRow({ icon, label, desc, children }: { icon: React.ReactNode; label: string; desc?: string; children?: React.ReactNode }) {
  return (
    <div
      className="flex items-center gap-4 p-4 rounded-2xl"
      style={{ background: '#0a1628', border: '1px solid #1a2e4540' }}
    >
      <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#0d1f3c' }}>
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-white text-sm font-medium">{label}</p>
        {desc && <p className="text-xs mt-0.5" style={{ color: '#4a7a9b' }}>{desc}</p>}
      </div>
      {children}
    </div>
  );
}

export default function SettingsScreen() {
  const { setScreen } = useNeoNetStore();
  const [killSwitch, setKillSwitch] = useState(true);
  const [dnsProtection, setDnsProtection] = useState(true);
  const [autoConnect, setAutoConnect] = useState(false);
  const [splitTunnel, setSplitTunnel] = useState(false);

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
        <h1 className="text-xl font-bold text-white">Настройки</h1>
      </div>

      {/* Connection section */}
      <p className="text-xs font-semibold mb-3 px-1" style={{ color: '#4a7a9b' }}>ПОДКЛЮЧЕНИЕ</p>
      <div className="flex flex-col gap-2 mb-6">
        <SettingRow
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          }
          label="Kill Switch"
          desc="Блокировка интернета при разрыве VPN"
        >
          <Toggle value={killSwitch} onChange={setKillSwitch} />
        </SettingRow>

        <SettingRow
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2v4" /><path d="M12 18v4" />
              <path d="M4.93 4.93l2.83 2.83" />
              <path d="M16.24 16.24l2.83 2.83" />
              <path d="M2 12h4" /><path d="M18 12h4" />
            </svg>
          }
          label="Защита DNS"
          desc="Предотвращает утечки DNS"
        >
          <Toggle value={dnsProtection} onChange={setDnsProtection} />
        </SettingRow>

        <SettingRow
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
              <path d="M23 4v6h-6" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
          }
          label="Автоподключение"
          desc="VPN включается автоматически"
        >
          <Toggle value={autoConnect} onChange={setAutoConnect} />
        </SettingRow>
      </div>

      {/* Advanced section */}
      <p className="text-xs font-semibold mb-3 px-1" style={{ color: '#4a7a9b' }}>ДОПОЛНИТЕЛЬНО</p>
      <div className="flex flex-col gap-2 mb-6">
        <SettingRow
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
              <path d="M4 12h16" /><path d="M4 6h16" /><path d="M4 18h16" />
            </svg>
          }
          label="Split Tunneling"
          desc="Выбор приложений для VPN"
        >
          <Toggle value={splitTunnel} onChange={setSplitTunnel} />
        </SettingRow>

        <SettingRow
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          }
          label="Протокол"
        >
          <span className="text-xs" style={{ color: '#00e5ff' }}>WireGuard</span>
        </SettingRow>

        <SettingRow
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          }
          label="Экспорт данных"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4a7a9b" strokeWidth="2" strokeLinecap="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </SettingRow>
      </div>

      {/* Status */}
      <div className="mt-auto p-4 rounded-2xl text-center" style={{ background: '#0a1628', border: '1px solid #1a2e4540' }}>
        <p className="text-xs" style={{ color: '#3a5a72' }}>NeoNet v1.0.0 • WireGuard Protocol</p>
      </div>
    </div>
  );
}
