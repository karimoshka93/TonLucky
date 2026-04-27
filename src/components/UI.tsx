import React from 'react';

export const TonIcon = ({ size = 20, className = "" }: { size?: number, className?: string }) => (
  <span 
    className={`toon-logo-icon ${className}`} 
    style={{ width: size, height: size }}
  />
);

export const PixelCard = ({ children, className = "", title }: { children: React.ReactNode, className?: string, title?: string }) => (
  <div className={`sophia-card ${className}`}>
    {title && (
      <div className="flex justify-between items-center mb-4">
        <span className="px-2 py-1 bg-ton-blue/10 text-ton-blue text-[10px] font-bold rounded uppercase tracking-wider">
          {title}
        </span>
      </div>
    )}
    {children}
  </div>
);

export const PixelButton = ({ 
  children, 
  onClick, 
  variant = 'purple', 
  className = "",
  disabled = false
}: { 
  children: React.ReactNode, 
  onClick?: () => void, 
  variant?: 'purple' | 'yellow' | 'green' | 'pink',
  className?: string,
  disabled?: boolean
}) => {
  // Mapping old variants to new design logic
  const buttonStyles = {
    purple: 'bg-ton-blue shadow-[0_4px_0_rgb(0,100,160)]',
    yellow: 'bg-yellow-600 shadow-[0_4px_0_rgb(160,100,0)]',
    green: 'bg-emerald-600 shadow-[0_4px_0_rgb(0,120,80)]',
    pink: 'bg-rose-600 shadow-[0_4px_0_rgb(160,20,60)]',
  };

  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={`w-full py-4 text-white font-black uppercase text-sm rounded-xl transition-all hover:brightness-110 active:translate-y-1 active:shadow-none disabled:opacity-50 disabled:grayscale ${buttonStyles[variant as keyof typeof buttonStyles]} ${className}`}
    >
      {children}
    </button>
  );
};
