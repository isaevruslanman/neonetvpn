'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useNeoNetStore } from '@/lib/store';
import SplashScreen from '@/components/neonet/SplashScreen';
import OnboardingScreen from '@/components/neonet/OnboardingScreen';
import AuthScreen from '@/components/neonet/AuthScreen';
import SubscriptionScreen from '@/components/neonet/SubscriptionScreen';
import MainScreen from '@/components/neonet/MainScreen';
import ServerScreen from '@/components/neonet/ServerScreen';
import SettingsScreen from '@/components/neonet/SettingsScreen';
import ProfileScreen from '@/components/neonet/ProfileScreen';
import AdRewardScreen from '@/components/neonet/AdRewardScreen';
import ChatScreen from '@/components/neonet/ChatScreen';

const screenComponents: Record<string, React.FC> = {
  splash: SplashScreen,
  onboarding: OnboardingScreen,
  auth: AuthScreen,
  subscription: SubscriptionScreen,
  main: MainScreen,
  servers: ServerScreen,
  settings: SettingsScreen,
  profile: ProfileScreen,
  'ad-reward': AdRewardScreen,
  chat: ChatScreen,
};

export default function NeoNetApp() {
  const screen = useNeoNetStore((s) => s.screen);

  const ScreenComponent = screenComponents[screen];

  return (
    <main className="relative w-full min-h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="w-full min-h-screen"
        >
          {ScreenComponent && <ScreenComponent />}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
