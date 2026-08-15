'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNeoNetStore } from '@/lib/store';
import { getTelegram } from '@/lib/telegram';

// Telegram invoice slugs — must match your bot's payment provider setup
// After connecting a payment provider in @BotFather (/pay), these will work
const INVOICE_MONTHLY = 'neonet_monthly';
const INVOICE_YEARLY = 'neonet_yearly';
const INVOICE_TRIAL = 'neonet_trial';

export default function SubscriptionScreen() {
  const { setPlan, setScreen, isTelegram } = useNeoNetStore();
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const openTelegramPayment = (invoiceSlug: string, planId: string) => {
    const tg = getTelegram();
    if (!tg) return;

    setSelected(planId);
    setLoading(true);

    try {
      tg.openInvoice(
        `https://t.me/NeoNetVpnbot?invoice=${invoiceSlug}`,
        (status: string) => {
          if (status === 'paid') {
            setPlan(planId as 'monthly' | 'yearly' | 'trial');
            setScreen('main');
          } else if (status === 'failed') {
            alert('Оплата не удалась. Попробуйте снова.');
          }
          setLoading(false);
          setSelected(null);
        }
      );
    } catch {
      // Fallback: demo mode if payment provider not connected yet
      setTimeout(() => {
        setPlan(planId as 'monthly' | 'yearly' | 'trial');
        setScreen('main');
        setLoading(false);
        setSelected(null);
      }, 1500);
    }
  };

  const handleSubscribe = (planId: string) => {
    setSelected(planId);
    setLoading(true);

    if (isTelegram) {
      // Use Telegram native payments
      const invoiceMap: Record<string, string> = {
        'trial': INVOICE_TRIAL,
        'yearly': INVOICE_YEARLY,
        'monthly': INVOICE_MONTHLY,
      };
      const slug = invoiceMap[planId];
      if (slug) {
        openTelegramPayment(slug, planId);
        return;
      }
    }

    // Web fallback (demo mode)
    setTimeout(() => {
      if (planId === 'yearly' || planId === 'monthly') {
        setPlan(planId === 'yearly' ? 'yearly' : 'monthly');
      } else {
        setPlan('trial');
      }
      setScreen('main');
      setLoading(false);
      setSelected(null);
    }, 1500);
  };

  const handleFree = () => {
    setLoading(true);
    setTimeout(() => {
      setPlan('free');
      setScreen('main');
      setLoading(false);
    }, 800);
  };

  return (
    <div
      className="min-h-screen flex flex-col px-6 py-10"
      style={{ background: 'linear-gradient(180deg, #050d1a 0%, #0a1628 50%, #0d1f3c 100%)' }}
    >
      {/* Back button */}
      <div className="w-full max-w-sm mx-auto">
        <button
          onClick={() => setScreen('main')}
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
          style={{ background: '#0d1f3c', border: '1px solid #1a2e45' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center gap-6 w-full max-w-sm mx-auto">
        <motion.h1
          className="text-2xl font-bold text-white"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Выберите план
        </motion.h1>

        <p className="text-sm text-center" style={{ color: '#5a8aa8' }}>
          {isTelegram ? 'Оплата через Telegram (безопасно)' : '7 дней бесплатно, затем — по тарифу'}
        </p>

        {/* Trial banner */}
        <motion.button
          onClick={() => handleSubscribe('trial')}
          className="w-full rounded-2xl p-4 flex items-center justify-between transition-all"
          style={{
            background: 'linear-gradient(135deg, #00b4d815, #0077b615)',
            border: '1.5px solid #00b4d850',
          }}
          whileTap={{ scale: 0.98 }}
          disabled={loading}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: '#00b4d820' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-white font-semibold text-sm">Попробовать 7 дней бесплатно</p>
              <p className="text-xs" style={{ color: '#5a8aa8' }}>Потом $19/год</p>
            </div>
          </div>
          {loading && selected === 'trial' ? (
            <motion.div
              className="w-5 h-5 border-2 rounded-full"
              style={{ borderColor: '#00e5ff transparent #00e5ff transparent' }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
            />
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          )}
        </motion.button>

        {/* Yearly plan */}
        <motion.button
          onClick={() => handleSubscribe('yearly')}
          className="w-full rounded-2xl p-4 text-left transition-all relative overflow-hidden"
          style={{
            background: selected === 'yearly' ? '#0d2440' : '#0a1628',
            border: `1.5px solid ${selected === 'yearly' ? '#00b4d8' : '#1a2e45'}`,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileTap={{ scale: 0.98 }}
          disabled={loading}
        >
          <div
            className="absolute top-0 right-0 px-3 py-1 text-xs font-bold rounded-bl-xl"
            style={{ background: '#00b4d8', color: '#050d1a' }}
          >
            ПОПУЛЯРНЫЙ
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-semibold">Годовая подписка</p>
              <p className="text-xs mt-0.5" style={{ color: '#5a8aa8' }}>~$1.58/мес</p>
            </div>
            <div className="text-right">
              <p className="text-xs line-through" style={{ color: '#3a5a72' }}>3520₽</p>
              <p className="text-xl font-bold" style={{ color: '#00e5ff' }}>$19</p>
              <p className="text-xs" style={{ color: '#5a8aa8' }}>/год • 1990₽</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {['Без рекламы', 'Все серверы', 'Приоритетная скорость', 'Неограниченные сессии'].map((f) => (
              <span
                key={f}
                className="text-xs px-2 py-1 rounded-lg"
                style={{ background: '#0d1f3c', color: '#5a8aa8' }}
              >
                {f}
              </span>
            ))}
          </div>
          {loading && selected === 'yearly' && (
            <div className="absolute inset-0 flex items-center justify-center" style={{ background: '#0a162890' }}>
              <motion.div
                className="w-8 h-8 rounded-full"
                style={{ borderColor: '#00e5ff transparent #00e5ff transparent', borderWidth: 3 }}
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
              />
            </div>
          )}
        </motion.button>

        {/* Monthly plan */}
        <motion.button
          onClick={() => handleSubscribe('monthly')}
          className="w-full rounded-2xl p-4 text-left transition-all relative overflow-hidden"
          style={{
            background: selected === 'monthly' ? '#0d2440' : '#0a1628',
            border: `1.5px solid ${selected === 'monthly' ? '#00b4d8' : '#1a2e45'}`,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileTap={{ scale: 0.98 }}
          disabled={loading}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-semibold">Месячная подписка</p>
              <p className="text-xs mt-0.5" style={{ color: '#5a8aa8' }}>/мес</p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold" style={{ color: '#00e5ff' }}>$3</p>
              <p className="text-xs" style={{ color: '#5a8aa8' }}>199₽/мес</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {['Без рекламы', 'Все серверы', 'Приоритетная скорость', 'Неограниченные сессии'].map((f) => (
              <span
                key={f}
                className="text-xs px-2 py-1 rounded-lg"
                style={{ background: '#0d1f3c', color: '#5a8aa8' }}
              >
                {f}
              </span>
            ))}
          </div>
          {loading && selected === 'monthly' && (
            <div className="absolute inset-0 flex items-center justify-center" style={{ background: '#0a162890' }}>
              <motion.div
                className="w-8 h-8 rounded-full"
                style={{ borderColor: '#00e5ff transparent #00e5ff transparent', borderWidth: 3 }}
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
              />
            </div>
          )}
        </motion.button>

        {/* Free mode button */}
        <button
          onClick={handleFree}
          className="w-full py-3 text-sm font-medium transition-colors"
          style={{ color: '#3a5a72' }}
          disabled={loading}
        >
          Продолжить бесплатно (с рекламой)
        </button>
      </div>
    </div>
  );
}
