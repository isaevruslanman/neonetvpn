'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNeoNetStore } from '@/lib/store';

interface Message {
  id: number;
  text: string;
  time: string;
  own: boolean;
}

const DEMO_MESSAGES: Message[] = [
  { id: 1, text: 'Привет! Сообщение защищено сквозным шифрованием NeoNet E2E.', time: '10:30', own: false },
  { id: 2, text: 'Даже мы не можем прочитать ваши сообщения.', time: '10:30', own: false },
  { id: 3, text: 'Привет! Понял, это круто.', time: '10:31', own: true },
];

function getTime(): string {
  const now = new Date();
  return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
}

export default function ChatScreen() {
  const { setScreen, userName } = useNeoNetStore();
  const [messages, setMessages] = useState<Message[]>(DEMO_MESSAGES);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg: Message = {
      id: Date.now(),
      text: input.trim(),
      time: getTime(),
      own: true,
    };
    setMessages((prev) => [...prev, newMsg]);
    setInput('');

    // Simulate reply
    setTimeout(() => {
      const replies = [
        'Сообщение доставлено и зашифровано. Ни кто не прочитает эту переписку.',
        'Ваше сообщение защищено 256-битным шифрованием AES-256.',
        'NeoNet Chat использует уникальный протокол шифрования. Переписка абсолютно конфиденциальна.',
        'Данные не хранятся на серверах. После прочтения сообщения уничтожаются.',
      ];
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          text: replies[Math.floor(Math.random() * replies.length)],
          time: getTime(),
          own: false,
        },
      ]);
    }, 1500);
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: 'linear-gradient(180deg, #050d1a 0%, #0a1628 50%, #0d1f3c 100%)' }}
    >
      {/* Header */}
      <div className="flex items-center gap-4 px-6 py-4" style={{ borderBottom: '1px solid #1a2e4540' }}>
        <button
          onClick={() => setScreen('main')}
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: '#0d1f3c', border: '1px solid #1a2e45' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <div className="flex-1">
          <h1 className="text-lg font-bold text-white">NeoNet Chat</h1>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#00e676' }} />
            <p className="text-xs" style={{ color: '#4a7a9b' }}>E2E зашифровано</p>
          </div>
        </div>
        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#0d1f3c', border: '1px solid #1a2e45' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4a7a9b" strokeWidth="2" strokeLinecap="round">
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </div>
      </div>

      {/* Encryption banner */}
      <motion.div
        className="mx-6 mt-3 rounded-2xl p-4"
        style={{
          background: 'linear-gradient(135deg, #00b4d810, #0077b610)',
          border: '1px solid #00b4d825',
        }}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: '#00b4d820' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <div>
            <p className="text-white font-semibold text-sm">Уникальная технология шифрования</p>
            <p className="text-xs mt-0.5" style={{ color: '#5a8aa8' }}>
              Самая конфиденциальная переписка. Сквозное шифрование AES-256. Никто, включая NeoNet, не может прочитать ваши сообщения.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-3"
        style={{ maxHeight: 'calc(100vh - 310px)' }}
      >
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              className={`flex ${msg.own ? 'justify-end' : 'justify-start'}`}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              <div
                className="max-w-[80%] rounded-2xl px-4 py-2.5"
                style={{
                  background: msg.own ? '#00b4d820' : '#0d1f3c',
                  border: `1px solid ${msg.own ? '#00b4d830' : '#1a2e45'}`,
                }}
              >
                <p className="text-sm text-white leading-relaxed">{msg.text}</p>
                <div className="flex items-center justify-end gap-1.5 mt-1">
                  <p className="text-xs" style={{ color: '#3a5a72' }}>{msg.time}</p>
                  {msg.own && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00b4d8" strokeWidth="2" strokeLinecap="round">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  )}
                  {!msg.own && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3a5a72" strokeWidth="2" strokeLinecap="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Input */}
      <div className="px-6 py-4 flex items-center gap-3" style={{ borderTop: '1px solid #1a2e4540' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Зашифрованное сообщение..."
          className="flex-1 px-4 py-3 rounded-2xl text-sm text-white placeholder:text-[#3a5a72] outline-none"
          style={{ background: '#0d1f3c', border: '1px solid #1a2e45' }}
        />
        <motion.button
          onClick={sendMessage}
          className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
          style={{
            background: input.trim() ? 'linear-gradient(135deg, #00b4d8, #0077b6)' : '#0d1f3c',
            border: input.trim() ? 'none' : '1px solid #1a2e45',
          }}
          whileTap={{ scale: 0.92 }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={input.trim() ? '#fff' : '#4a7a9b'} strokeWidth="2" strokeLinecap="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </motion.button>
      </div>
    </div>
  );
}
