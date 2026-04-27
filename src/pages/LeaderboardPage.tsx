import React from 'react';
import { TonIcon, PixelCard } from '../components/UI';
import { Trophy, Medal, Star, TrendingUp } from 'lucide-react';

const TOP_PLAYERS = [
  { username: 'ton_og', wins: 542, amount: 24500, rank: 1 },
  { username: 'diamond_hands', wins: 312, amount: 18200, rank: 2 },
  { username: 'pixel_boy', wins: 289, amount: 15400, rank: 3 },
  { username: 'ether_ghost', wins: 156, amount: 8200, rank: 4 },
  { username: 'ton_fanatic', wins: 142, amount: 7800, rank: 5 },
];

export default function LeaderboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-4">
        <Trophy className="text-yellow-500" size={24} />
        <h2 className="text-xl font-black uppercase italic text-white tracking-tight">Leaderboard</h2>
      </div>

      {/* Top 3 Podium */}
      <div className="flex justify-around items-end py-10 bg-gradient-to-t from-black to-[#18181B] rounded-3xl border border-zinc-800 mb-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,136,204,0.1),transparent)]" />
        <PodiumPlace player={TOP_PLAYERS[1]} height="h-24" color="bg-zinc-700" ringColor="ring-zinc-600" />
        <PodiumPlace player={TOP_PLAYERS[0]} height="h-32" color="bg-yellow-600" ringColor="ring-yellow-500" />
        <PodiumPlace player={TOP_PLAYERS[2]} height="h-20" color="bg-orange-800" ringColor="ring-orange-700" />
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <StatCard icon={<Star size={16} />} label="Active Custodians" value="1,248" />
        <StatCard icon={<TrendingUp size={16} />} label="Total Settlements" value="84.2K TON" />
      </div>

      {/* Full List */}
      <div className="space-y-2">
        <div className="px-5 py-2 flex justify-between text-[10px] font-black text-zinc-600 uppercase tracking-[0.15em]">
          <span>Rank & Guardian</span>
          <span>Performance</span>
        </div>
        {TOP_PLAYERS.map((player, idx) => (
          <div key={idx} className="bg-[#18181B] border border-zinc-800 p-5 rounded-2xl flex justify-between items-center group hover:border-ton-blue transition-colors">
            <div className="flex items-center gap-5">
              <span className="font-mono text-[16px] text-zinc-600 font-black w-8">#{player.rank}</span>
              <div className="font-bold text-[11px] uppercase text-zinc-200 tracking-tight">{player.username}</div>
            </div>
            <div className="text-right">
              <div className="font-mono text-[11px] text-white font-bold">{player.wins} SETTLED</div>
              <div className="font-mono text-[9px] text-emerald-400 flex items-center justify-end gap-1 mt-1 font-bold">
                {player.amount.toLocaleString()} <TonIcon size={12} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PodiumPlace({ player, height, color, ringColor }: { player: any, height: string, color: string, ringColor: string }) {
  return (
    <div className="flex flex-col items-center gap-3 z-10">
      <div className={`w-14 h-14 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center ring-4 ${ringColor} ring-opacity-20`}>
        <User size={28} className="text-white opacity-40" />
      </div>
      <div className="font-mono text-[9px] font-black uppercase text-zinc-200 max-w-[70px] text-center truncate italic">
        {player.username}
      </div>
      <div className={`${height} w-20 ${color} rounded-t-2xl flex items-center justify-center shadow-lg`}>
        <span className="font-mono text-[20px] font-black text-white">#{player.rank}</span>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="p-5 bg-[#18181B] border border-zinc-800 rounded-2xl space-y-2">
      <div className="text-zinc-500 text-[8px] font-black uppercase tracking-widest flex items-center gap-2">
        {icon} {label}
      </div>
      <div className="text-white text-[16px] font-mono font-bold">{value}</div>
    </div>
  );
}
