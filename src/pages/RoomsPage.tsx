import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TonIcon, PixelCard, PixelButton } from '../components/UI';
import { ROOM_CONFIGS } from '../constants';
import { IntervalType } from '../types';
import { Users, Zap, Calendar, Star, Trophy as TrophyIcon } from 'lucide-react';

export default function RoomsPage() {
  const [filter, setFilter] = useState<IntervalType>(IntervalType.DAILY);

  const filteredRooms = ROOM_CONFIGS.filter(r => r.interval === filter);

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden p-6 bg-[#18181B] rounded-2xl border-b-4 border-black">
        <div className="absolute top-0 right-0 p-4 opacity-5 text-ton-blue">
          <Zap size={120} />
        </div>
        <h2 className="text-[10px] text-ton-blue mb-2 uppercase font-bold tracking-widest">
          Next Draw In...
        </h2>
        <div className="font-mono text-[32px] text-white flex items-baseline gap-2 mb-4 font-bold">
          02<span className="text-[14px] text-zinc-500">H</span> 45<span className="text-[14px] text-zinc-500">M</span>
        </div>
        <PixelButton variant="purple" className="w-full">
          Quick Entry (1 <TonIcon size={12} className="ml-1" />)
        </PixelButton>
      </div>

      {/* Interval Tabs */}
      <div className="flex gap-2 p-1 bg-zinc-900 rounded-xl border border-zinc-800">
        {Object.values(IntervalType).map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`flex-1 py-2 font-bold text-[10px] uppercase rounded-lg transition-all ${
              filter === type 
                ? 'bg-[#18181B] text-white shadow-lg' 
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Rooms Grid */}
      <div className="grid gap-4">
        {filteredRooms.map((room, idx) => (
          <RoomCard key={idx} room={room as any} />
        ))}
      </div>

      {/* Daily Tasks Section */}
      <div className="mt-8 space-y-4">
        <h3 className="text-[10px] uppercase text-zinc-500 font-bold tracking-widest flex items-center gap-2">
          <Star size={14} className="text-yellow-500" /> Daily Tasks
        </h3>
        <div className="space-y-2">
          <TaskItem title="Enter 3 daily rooms" current={1} total={3} reward={0.1} />
          <TaskItem title="Refer a friend" current={0} total={1} reward={0.5} />
          <TaskItem title="Claim daily gift" current={0} total={1} reward={0.05} />
        </div>
      </div>
    </div>

  );
}

function RoomCard({ room }: { room: any }) {
  // Mock occupancy for display
  const occupancy = Math.floor(Math.random() * room.maxParticipants);
  const progress = (occupancy / room.maxParticipants) * 100;

  return (
    <PixelCard title={room.name} className="overflow-hidden border-t-2 border-ton-blue">
      <div className="flex justify-between items-end mb-4">
        <div>
          <div className="text-zinc-500 font-bold text-[8px] uppercase mb-1">Prize pool</div>
          <div className="font-mono text-[20px] text-emerald-400 flex items-center gap-2 font-bold">
            {room.prize.toFixed(1)} <TonIcon size={18} />
          </div>
        </div>
        <div className="text-right">
          <div className="text-zinc-500 font-bold text-[8px] uppercase mb-1">Entry</div>
          <div className="font-mono text-[14px] flex items-center justify-end gap-1 font-bold text-zinc-300">
            {room.entryFee.toFixed(1)} <TonIcon size={14} />
          </div>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter text-zinc-500">
          <span>{room.name} Fullness</span>
          <span>{occupancy}/{room.maxParticipants} Players</span>
        </div>
        <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
          <div 
            className={`h-full bg-gradient-to-r ${room.systemId === 1 ? 'from-ton-blue to-sky-400' : 'from-yellow-500 to-orange-400'}`} 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <PixelButton 
        variant={room.systemId === 1 ? 'purple' : 'yellow'} 
        className="w-full"
        onClick={() => alert(`Entering ${room.name}`)}
      >
        Enter Room Now
      </PixelButton>
    </PixelCard>
  );
}

function TaskItem({ title, current, total, reward }: { title: string, current: number, total: number, reward: number }) {
  return (
    <div className="bg-[#18181B] border border-zinc-800 p-4 rounded-xl flex justify-between items-center transition-all hover:border-zinc-700">
      <div>
        <div className="font-bold text-[10px] uppercase text-zinc-200 mb-1 tracking-tight">{title}</div>
        <div className="font-mono text-[8px] text-emerald-400 uppercase font-bold tracking-wider">+{reward} TON Reward</div>
      </div>
      <div className="text-right flex items-center gap-4">
        <div className="font-mono text-[10px] text-zinc-500">{current}/{total}</div>
        <button 
          className={`px-4 py-2 text-[8px] font-bold uppercase rounded-lg transition-all ${
            current >= total 
              ? 'bg-emerald-600 text-white shadow-lg' 
              : 'bg-zinc-800 text-zinc-600 cursor-not-allowed border border-zinc-700'
          }`}
        >
          {current >= total ? 'Claim' : 'Go'}
        </button>
      </div>
    </div>
  );
}
