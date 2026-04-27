import React from 'react';
import { useTonAddress } from '@tonconnect/ui-react';
import { TonIcon, PixelCard, PixelButton } from '../components/UI';
import { 
  History, 
  ArrowDownCircle, 
  ArrowUpCircle, 
  Users, 
  Crown,
  Settings,
  Copy,
  ExternalLink
} from 'lucide-react';

export default function ProfilePage() {
  const address = useTonAddress();

  if (!address) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center space-y-6">
        <div className="w-24 h-24 bg-zinc-900 border border-zinc-800 rounded-3xl flex items-center justify-center animate-pulse">
          <Users size={48} className="text-zinc-700" />
        </div>
        <h2 className="text-lg font-extrabold uppercase tracking-tighter">Connect Wallet</h2>
        <p className="text-[10px] text-zinc-500 uppercase tracking-widest leading-relaxed max-w-[200px] font-bold">
          Login to your TON wallet to manage your entries and wins.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* User Header */}
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 bg-ton-blue rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-500/20">
          <Crown size={40} className="text-white" />
        </div>
        <div>
          <h2 className="text-lg font-black uppercase italic text-white flex items-center gap-2">
            LuckyPlayer_42 <span className="not-italic text-[10px] text-ton-blue bg-ton-blue/10 px-2 py-0.5 rounded">MOD</span>
          </h2>
          <div className="text-[10px] text-zinc-500 mt-1 flex items-center gap-2 font-mono">
            {address.slice(0, 12)}... <Copy size={12} className="cursor-pointer hover:text-white transition-colors" />
          </div>
          <div className="mt-3 inline-block px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-[8px] font-black uppercase tracking-tighter">
            VIP MEMBER • LVL 5
          </div>
        </div>
      </div>

      {/* Balance Card */}
      <PixelCard className="bg-gradient-to-br from-[#18181B] to-black border-t-2 border-emerald-500">
        <div className="flex justify-between items-start">
          <div>
            <div className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-2">Available Balance</div>
            <div className="font-mono text-[36px] text-white flex items-center gap-3 font-bold">
              42.50 <TonIcon size={28} />
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-1">Total Won</div>
            <div className="font-mono text-[14px] text-emerald-400 font-bold">+1,240.00</div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3 mt-8">
          <PixelButton variant="green" className="flex items-center justify-center gap-2 !py-5">
             <ArrowDownCircle size={18} /> Deposit
          </PixelButton>
          <PixelButton variant="purple" className="flex items-center justify-center gap-2 !py-5">
            <ArrowUpCircle size={18} /> Withdraw
          </PixelButton>
        </div>
      </PixelCard>

      {/* Referral Program */}
      <PixelCard title="Referral Program" className="border-t-2 border-zinc-700">
        <div className="space-y-5">
          <p className="text-[11px] text-zinc-400 leading-relaxed font-semibold">
            Invite colleagues and secure a <span className="text-emerald-400 font-bold">1% INSTANT REBATE</span> on every ticket they purchase!
          </p>
          <div className="flex bg-black px-4 py-3 rounded-xl border border-zinc-800 justify-between items-center group cursor-pointer hover:border-zinc-700 transition-all">
            <span className="font-mono text-[10px] text-zinc-300 font-bold tracking-tight">LUCKY_REF_9821</span>
            <Copy size={16} className="text-ton-blue group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex justify-around py-4 border-y border-zinc-800/50">
            <Stat label="Total Referrals" value="12" />
            <Stat label="Passive Earn" value="2.50 TON" />
          </div>
        </div>
      </PixelCard>

      {/* VIP Section */}
      <div className="bg-[#18181B] p-6 rounded-3xl border-2 border-yellow-500/20 relative overflow-hidden group">
        <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
          <Crown size={120} className="text-yellow-500" />
        </div>
        <h3 className="text-xs font-black text-yellow-500 uppercase mb-2 flex items-center gap-2 tracking-widest">
          <Crown size={16} /> VIP HIGH ROLLERS
        </h3>
        <p className="text-[10px] text-zinc-400 uppercase leading-relaxed mb-6 font-bold">
          Elevate your status. Minimum 100 TON deposit unlocks the <span className="text-white">Gold Tier</span> rooms and 24/7 priority extraction.
        </p>
        <PixelButton variant="yellow" className="w-full text-white">
          Upgrade Account Now
        </PixelButton>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[#18181B] p-5 rounded-2xl border border-zinc-800">
          <div className="text-[10px] text-zinc-500 font-black uppercase mb-1 tracking-widest">WIN COUNTER</div>
          <div className="font-mono text-[24px] text-white font-bold">24</div>
        </div>
        <div className="bg-[#18181B] p-5 rounded-2xl border border-zinc-800">
          <div className="text-[10px] text-zinc-500 font-black uppercase mb-1 tracking-widest">LOYALTY XP</div>
          <div className="font-mono text-[24px] text-white font-bold">8,421</div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string, value: string }) {
  return (
    <div className="text-center">
      <div className="text-[9px] text-zinc-500 uppercase font-black tracking-widest mb-1">{label}</div>
      <div className="font-mono text-[14px] text-white font-bold uppercase">{value}</div>
    </div>
  );
}
