import { create } from 'zustand';

export type Screen =
  | 'splash'
  | 'onboarding'
  | 'auth'
  | 'subscription'
  | 'main'
  | 'servers'
  | 'settings'
  | 'profile'
  | 'chat'
  | 'ad-reward';

export type VpnStatus = 'disconnected' | 'connecting' | 'connected';
export type PlanType = 'free' | 'trial' | 'monthly' | 'yearly';

export interface TelegramUserData {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
}

export interface Server {
  id: string;
  country: string;
  city: string;
  flag: string;
  ping: number;
  premium: boolean;
  load: number;
}

export interface NeoNetState {
  // Navigation
  screen: Screen;
  previousScreen: Screen | null;
  setScreen: (screen: Screen) => void;
  goBack: () => void;

  // Telegram
  telegramUser: TelegramUserData | null;
  setTelegramUser: (user: TelegramUserData | null) => void;
  isTelegram: boolean;
  setIsTelegram: (v: boolean) => void;

  // Onboarding
  onboardingStep: number;
  setOnboardingStep: (step: number) => void;

  // Auth
  isAuthenticated: boolean;
  userName: string;
  userEmail: string;
  userAvatar: string;
  authMethod: 'google' | 'apple' | 'anonymous' | 'telegram' | null;
  login: (method: 'google' | 'apple' | 'anonymous' | 'telegram', name?: string, email?: string, avatar?: string) => void;
  logout: () => void;

  // VPN
  vpnStatus: VpnStatus;
  connectedServer: Server | null;
  connectionTime: number;
  sessionTimeLeft: number;
  setVpnStatus: (status: VpnStatus) => void;
  connectVpn: (server: Server) => void;
  disconnectVpn: () => void;
  tickSession: () => void;

  // Subscription
  plan: PlanType;
  trialDaysLeft: number;
  setPlan: (plan: PlanType) => void;

  // Servers
  servers: Server[];
  selectedServer: Server | null;
  setSelectedServer: (server: Server) => void;

  // Stats
  usersOnline: number;
  protectedToday: number;

  // Free mode
  adWatched: boolean;
  setAdWatched: (v: boolean) => void;
  bonusActive: boolean;
  bonusTimeLeft: number;
  activateBonus: () => void;
  tickBonus: () => void;

  // Payment
  paymentPending: boolean;
  setPaymentPending: (v: boolean) => void;
}

const SERVERS: Server[] = [
  { id: 'auto', country: 'Авто', city: 'Лучший сервер', flag: '\uD83C\uDF10', ping: 0, premium: false, load: 0 },
  { id: 'nl-1', country: 'Нидерланды', city: 'Амстердам', flag: '🇳🇱', ping: 32, premium: false, load: 45 },
  { id: 'de-1', country: 'Германия', city: 'Франкфурт', flag: '\uD83C\uDDE9\uD83C\uDDEA', ping: 38, premium: false, load: 62 },
  { id: 'fi-1', country: 'Финляндия', city: 'Хельсинки', flag: '\uD83C\uDDEB\uD83C\uDDEE', ping: 25, premium: false, load: 38 },
  { id: 'us-1', country: 'США', city: 'Нью-Йорк', flag: '\uD83C\uDDFA\uD83C\uDDF8', ping: 95, premium: true, load: 30 },
  { id: 'us-2', country: 'США', city: 'Лос-Анджелес', flag: '\uD83C\uDDFA\uD83C\uDDF8', ping: 110, premium: true, load: 55 },
  { id: 'jp-1', country: 'Япония', city: 'Токио', flag: '\uD83C\uDDFE\uD83C\uDDF7', ping: 88, premium: true, load: 40 },
  { id: 'sg-1', country: 'Сингапур', city: 'Сингапур', flag: '\uD83C\uDDF8\uD83C\uDDEC', ping: 75, premium: true, load: 35 },
  { id: 'gb-1', country: 'Великобритания', city: 'Лондон', flag: '\uD83C\uDDEC\uD83C\uDDE7', ping: 55, premium: true, load: 50 },
  { id: 'ca-1', country: 'Канада', city: 'Торонто', flag: '\uD83C\uDDE8\uD83C\uDDE6', ping: 100, premium: true, load: 28 },
  { id: 'fr-1', country: 'Франция', city: 'Париж', flag: '\uD83C\uDDEB\uD83C\uDDF7', ping: 45, premium: true, load: 42 },
  { id: 'ch-1', country: 'Швейцария', city: 'Цюрих', flag: '\uD83C\uDDE8\uD83C\uDDED', ping: 42, premium: true, load: 22 },
];

export const useNeoNetStore = create<NeoNetState>((set, get) => ({
  // Navigation
  screen: 'splash',
  previousScreen: null,
  setScreen: (screen) => set({ previousScreen: get().screen, screen }),
  goBack: () => {
    const prev = get().previousScreen;
    if (prev) set({ screen: prev, previousScreen: null });
  },

  // Telegram
  telegramUser: null,
  setTelegramUser: (user) => set({ telegramUser: user }),
  isTelegram: false,
  setIsTelegram: (v) => set({ isTelegram: v }),

  // Onboarding
  onboardingStep: 0,
  setOnboardingStep: (step) => set({ onboardingStep: step }),

  // Auth
  isAuthenticated: false,
  userName: '',
  userEmail: '',
  userAvatar: '',
  authMethod: null,
  login: (method, name, email, avatar) => set({
    isAuthenticated: true,
    authMethod: method,
    userName: name || 'Пользователь',
    userEmail: email || '',
    userAvatar: avatar || '',
  }),
  logout: () => set({
    isAuthenticated: false,
    userName: '',
    userEmail: '',
    userAvatar: '',
    authMethod: null,
    vpnStatus: 'disconnected',
    connectedServer: null,
    plan: 'free',
    trialDaysLeft: 7,
    screen: 'auth',
    previousScreen: null,
  }),

  // VPN
  vpnStatus: 'disconnected',
  connectedServer: null,
  connectionTime: 0,
  sessionTimeLeft: 3600,
  setVpnStatus: (status) => set({ vpnStatus: status }),
  connectVpn: (server) => {
    set({ vpnStatus: 'connecting', connectedServer: server, connectionTime: 0, sessionTimeLeft: 3600 });
    setTimeout(() => {
      set({ vpnStatus: 'connected', connectionTime: Date.now() });
    }, 2000);
  },
  disconnectVpn: () => set({
    vpnStatus: 'disconnected',
    connectedServer: null,
    connectionTime: 0,
    sessionTimeLeft: 3600,
    adWatched: false,
    bonusActive: false,
  }),
  tickSession: () => {
    const { plan, bonusActive, vpnStatus } = get();
    if (vpnStatus !== 'connected') return;
    if (plan === 'free' && !bonusActive) {
      const left = get().sessionTimeLeft - 1;
      if (left <= 0) {
        set({ vpnStatus: 'disconnected', connectedServer: null, sessionTimeLeft: 3600, adWatched: false });
      } else {
        set({ sessionTimeLeft: left });
      }
    }
  },

  // Subscription
  plan: 'free',
  trialDaysLeft: 7,
  setPlan: (plan) => set({ plan }),

  // Servers
  servers: SERVERS,
  selectedServer: SERVERS[0],
  setSelectedServer: (server) => set({ selectedServer: server }),

  // Stats
  usersOnline: 14832,
  protectedToday: 892451,

  // Free mode
  adWatched: false,
  setAdWatched: (v) => set({ adWatched: v }),
  bonusActive: false,
  bonusTimeLeft: 10800,
  activateBonus: () => set({ bonusActive: true, bonusTimeLeft: 10800 }),
  tickBonus: () => {
    if (!get().bonusActive) return;
    const left = get().bonusTimeLeft - 1;
    if (left <= 0) {
      set({ bonusActive: false, bonusTimeLeft: 0 });
    } else {
      set({ bonusTimeLeft: left });
    }
  },

  // Payment
  paymentPending: false,
  setPaymentPending: (v) => set({ paymentPending: v }),
}));
