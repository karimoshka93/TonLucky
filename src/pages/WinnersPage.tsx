import React from 'react';
import { TonIcon, PixelCard } from '../components/UI';
import { Award, Trophy as TrophyIcon, User } from 'lucide-react';

const MOCK_WINNERS = [
  { username: 'crypto_ninja', amount: 9500, room: 'Monthly System 2', time: '2h ago' },
  { username: 'ton_whale', amount: 340, room: 'Weekly System 2', time: '4h ago' },
  { username: 'pixel_master', amount: 95, room: 'Daily System 2', time: '6h ago' },
  { username: 'lucky_cat', amount: 30, room: 'Weekly System 1', time: '8h ago' },
  { username: 'ton_moon', amount: 9, room: 'Daily System 1', time: '12h ago' },
];

export default function WinnersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-4">
        <Award className="text-ton-blue" size={24} />
        <h2 className="text-xl font-black uppercase italic text-white tracking-tight">Hall of Fame</h2>
      </div>

      <div className="space-y-3">
        {MOCK_WINNERS.map((winner, idx) => (
          <div 
            key={idx} 
            className="bg-[#18181B] border-l-4 border-emerald-500 rounded-xl p-4 flex justify-between items-center transition-all hover:bg-zinc-900 overflow-hidden relative group"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-black border border-zinc-800 rounded-xl flex items-center justify-center">
                <User size={24} className="text-ton-blue opacity-50" />
              </div>
              <div>
                <div className="text-xs font-black uppercase text-zinc-100">{winner.username}</div>
                <div className="text-[9px] font-bold uppercase text-zinc-500 mt-1">{winner.room}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-mono text-[14px] text-emerald-400 flex items-center justify-end gap-1 font-bold">
                +{winner.amount} <TonIcon size={14} />
              </div>
              <div className="text-[9px] font-bold text-zinc-600 mt-1 uppercase tracking-tighter">{winner.time}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="py-12 text-center bg-zinc-900/30 border-2 border-dashed border-zinc-800 rounded-3xl">
        <div className="text-[10px] text-zinc-600 font-black uppercase tracking-[0.2em] mb-2 italic">Generating Next Epoch...</div>
      </div>
    </div>

  );
}
