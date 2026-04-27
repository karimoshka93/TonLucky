/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { TonConnectUIProvider, useTonConnectUI, useTonAddress } from '@tonconnect/ui-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  User, 
  Trophy, 
  Info, 
  MessageCircle, 
  Share2, 
  ChevronRight,
  TrendingUp,
  Award,
  Zap,
  Globe
} from 'lucide-react';
import { TonIcon, PixelCard, PixelButton } from './components/UI';
import { ROOM_CONFIGS, SOCIAL_LINKS } from './constants';
import { IntervalType } from './types';

// Mock Pages for now
import RoomsPage from './pages/RoomsPage';
import ProfilePage from './pages/ProfilePage';
import LeaderboardPage from './pages/LeaderboardPage';
import WinnersPage from './pages/WinnersPage';
import AboutPage from './pages/AboutPage';

const manifestUrl = 'https://raw.githubusercontent.com/ton-community/tutorials/main/03-client/test/public/tonconnect-manifest.json';

function AppContent() {
  const [activeTab, setActiveTab] = useState('home');
  const address = useTonAddress();
  const [tonConnectUI] = useTonConnectUI();

  const renderPage = () => {
    switch (activeTab) {
      case 'home': return <RoomsPage />;
      case 'profile': return <ProfilePage />;
      case 'leaderboard': return <LeaderboardPage />;
      case 'winners': return <WinnersPage />;
      case 'about': return <AboutPage />;
      default: return <RoomsPage />;
    }
  };

  return (
    <div className="min-h-screen pb-24 max-w-md mx-auto relative border-x border-zinc-800 bg-sophia-bg">
      {/* Header */}
      <header className="p-4 flex justify-between items-center bg-sophia-card border-b-4 border-black sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-ton-blue rounded-lg flex items-center justify-center font-bold text-2xl text-white">T</div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tighter text-white uppercase italic">
              TONLOTTO <span className="text-ton-blue text-sm uppercase font-mono font-normal not-italic tracking-normal">v1.0</span>
            </h1>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Official Telegram Lottery</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {!address ? (
            <button 
              onClick={() => tonConnectUI.connectWallet()}
              className="bg-ton-blue hover:bg-sky-500 px-3 py-2 rounded text-xs font-bold transition-all uppercase text-white shadow-lg shadow-blue-900/40"
            >
              Connect
            </button>
          ) : (
            <div className="bg-black p-2 px-3 rounded-lg flex items-center gap-2 border border-zinc-800">
              <div className="text-right">
                <p className="text-[8px] text-zinc-500 uppercase font-bold leading-none">Wallet balance</p>
                <div className="text-xs font-mono font-bold text-emerald-400 mt-1 flex items-center gap-1">
                  <TonIcon size={10} /> {address.slice(0, 4)}...{address.slice(-4)}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-sophia-card border-t border-zinc-800 z-50 px-2 py-4 flex justify-around items-center backdrop-blur-md bg-opacity-90">
        <NavItem active={activeTab === 'home'} onClick={() => setActiveTab('home')} icon={<Home size={20} />} label="Play" />
        <NavItem active={activeTab === 'winners'} onClick={() => setActiveTab('winners')} icon={<Award size={20} />} label="Wins" />
        <NavItem active={activeTab === 'leaderboard'} onClick={() => setActiveTab('leaderboard')} icon={<Trophy size={20} />} label="Ranks" />
        <NavItem active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} icon={<User size={20} />} label="Me" />
        <NavItem active={activeTab === 'about'} onClick={() => setActiveTab('about')} icon={<Info size={20} />} label="Info" />
      </nav>
    </div>
  );
}

function NavItem({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-ton-blue' : 'text-zinc-500'}`}
    >
      <div className={`${active ? 'scale-110 drop-shadow-[0_0_8px_rgba(0,136,204,0.4)]' : ''}`}>
        {icon}
      </div>
      <span className="font-bold text-[9px] uppercase tracking-tighter font-mono">{label}</span>
    </button>
  );
}

export default function App() {
  return (
    <TonConnectUIProvider manifestUrl={manifestUrl}>
      <AppContent />
    </TonConnectUIProvider>
  );
}

