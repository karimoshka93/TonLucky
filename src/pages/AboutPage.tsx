import React from 'react';
import { TonIcon, PixelCard, PixelButton } from '../components/UI';
import { Award, Gamepad2, Info, MessageSquare, Twitter, Instagram, Smartphone } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

export default function AboutPage() {
  return (
    <div className="space-y-6">
      {/* App Info */}
      <div className="text-center space-y-5 py-10">
        <div className="relative inline-block">
          <div className="w-28 h-28 bg-ton-blue rounded-3xl mx-auto flex items-center justify-center shadow-2xl shadow-blue-500/30">
             <Gamepad2 size={56} className="text-white" />
          </div>
          <div className="absolute -bottom-2 -right-4 bg-emerald-500 px-3 py-1 rounded-full text-black font-black text-[9px] uppercase tracking-tighter">
            PRO V1.0.2
          </div>
        </div>
        <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter">
          TON<span className="text-ton-blue not-italic">LOTTO</span>
        </h2>
        <p className="text-[11px] text-zinc-500 leading-relaxed uppercase max-w-[280px] mx-auto font-bold tracking-widest">
          The Premier Decentralized Lottery Settlement Protocol on TON.
        </p>
      </div>

      {/* Features List */}
      <div className="space-y-3">
        <FeatureItem 
          icon={<Award className="text-ton-blue" />} 
          title="Consensus Fair" 
          desc="Entropy is generated via VRF and verified directly on the TON blockchain." 
        />
        <FeatureItem 
          icon={<Smartphone className="text-emerald-400" />} 
          title="Direct Liquidation" 
          desc="Winning claims are settled instantly to your connected non-custodial wallet." 
        />
        <FeatureItem 
          icon={<MessageSquare className="text-ton-blue" />} 
          title="Global Support" 
          desc="Access 24/7 technical documentation and engineering support." 
        />
      </div>

      {/* Social Media */}
      <PixelCard title="Protocol Community">
        <div className="grid grid-cols-2 gap-3">
          <SocialBtn icon={<MessageSquare size={18} />} label="Telegram" color="bg-[#1DA1F2]/10 text-[#1DA1F2]" link={SOCIAL_LINKS.telegram} />
          <SocialBtn icon={<Twitter size={18} />} label="X Station" color="bg-white/5 text-white" link={SOCIAL_LINKS.x} />
          <SocialBtn icon={<Instagram size={18} />} label="Instagram" color="bg-rose-500/10 text-rose-500" link={SOCIAL_LINKS.instagram} />
          <SocialBtn icon={<Info size={18} />} label="Technical Docs" color="bg-emerald-500/10 text-emerald-400" link="#" />
        </div>
      </PixelCard>

      {/* Legal */}
      <div className="text-center text-[8px] text-zinc-700 uppercase py-8 font-mono tracking-widest">
        Participation carries capital risk. Conduct your own due diligence. <br/>
        &copy; 2024 TONLOTTO PROTOCOL FOUNDATION
      </div>
    </div>
  );
}

function FeatureItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="flex gap-5 p-5 rounded-2xl border border-zinc-800 bg-[#18181B] transition-all hover:border-zinc-700">
      <div className="shrink-0 pt-1">{icon}</div>
      <div>
        <div className="text-[11px] font-black uppercase text-zinc-100 mb-1 tracking-tight">{title}</div>
        <p className="text-[10px] text-zinc-500 uppercase leading-normal font-bold tracking-tight">{desc}</p>
      </div>
    </div>
  );
}

function SocialBtn({ icon, label, color, link }: { icon: React.ReactNode, label: string, color: string, link: string }) {
  return (
    <a 
      href={link} 
      target="_blank" 
      rel="noreferrer"
      className={`${color} border border-current border-opacity-10 rounded-xl p-4 flex flex-col items-center gap-2 hover:bg-current hover:bg-opacity-5 transition-all group`}
    >
      <div className="group-hover:scale-110 transition-transform">{icon}</div>
      <span className="font-mono text-[8px] font-black uppercase tracking-tighter">{label}</span>
    </a>
  );
}
