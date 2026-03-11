'use client';

import { cn } from './cn';

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  glow?: 'blue' | 'green' | 'orange' | 'purple' | 'red' | 'none';
}

const glowColors = {
  blue: 'hover:shadow-blue-500/10 hover:shadow-lg hover:border-blue-500/20',
  green: 'hover:shadow-emerald-500/10 hover:shadow-lg hover:border-emerald-500/20',
  orange: 'hover:shadow-orange-500/10 hover:shadow-lg hover:border-orange-500/20',
  purple: 'hover:shadow-purple-500/10 hover:shadow-lg hover:border-purple-500/20',
  red: 'hover:shadow-red-500/10 hover:shadow-lg hover:border-red-500/20',
  none: '',
};

export function BentoCard({ children, className, onClick, glow = 'none' }: BentoCardProps) {
  return (
    <div
      className={cn(
        'bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-5 transition-all duration-200',
        onClick && 'cursor-pointer hover:bg-slate-800/60',
        glow !== 'none' && glowColors[glow],
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
