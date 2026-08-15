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

  // Onboarding
  onboardingStep: number;
  setOnboardingStep: (step: number) => void;

  // Auth
  isAuthenticated: boolean;
  userName: string;
  userEmail: string;
  authMethod: 'google' | 'apple' | 'anonymous' | null;
  login: (method: 'google' | 'apple' | 'anonymous', name?: string, email?: string) => void;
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
}

const SERVERS: Server[] = [
  { id: 'auto', country: 'Авто', city: 'Лучший сервер', flag: '🌐', ping: 0, premium: false, load: 0 },
  { id: 'nl-1', country: 'Нидерланды', city: 'Амстердам', flag: '🇳🇱', ping: 32, premium: false, load: 45 },
  { id: 'de-1', country: 'Германия', city: 'Франкфурт', flag: '🇩🇪', ping: 38, premium: false, load: 62 },
  { id: 'us-1', country: 'США', city: 'Нью-Йорк', flag: '🇺🇸', ping: 95, premium: true, load: 30 },
  { id: 'us-2', country: 'США', city: 'Лос-Анджелес', flag: '🇺🇸', ping: 110, premium: true, load: 55 },
  { id: 'jp-1', country: 'Япония', city: 'Токио', flag: '🇯🇵', ping: 88, premium: true, load: 40 },
  { id: 'sg-1', country: 'Сингапур', city: 'Сингапур', flag: '🇸🇬', ping: 75, premium: true, load: 35 },
  { id: 'gb-1', country: 'Великобритания', city: 'Лондон', flag: '🇬🇧', ping: 55, premium: true, load: 50 },
  { id: 'ca-1', country: 'Канада', city: 'Торонто', flag: '🇨🇦', ping: 100, premium: true, load: 28 },
  { id: 'fr-1', country: 'Франция', city: 'Париж', flag: '🇫🇷', ping: 45, premium: true, load: 42 },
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

  // Onboarding
  onboardingStep: 0,
  setOnboardingStep: (step) => set({ onboardingStep: step }),

  // Auth
  isAuthenticated: false,
  userName: '',
  userEmail: '',
  authMethod: null,
  login: (method, name, email) => set({
    isAuthenticated: true,
    authMethod: method,
    userName: name || (method === 'anonymous' ? 'Пользователь' : 'Пользователь'),
    userEmail: email || '',
  }),
  logout: () => set({
    isAuthenticated: false,
    userName: '',
    userEmail: '',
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
}));
