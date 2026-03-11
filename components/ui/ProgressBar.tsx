'use client';

import { cn } from './cn';

interface ProgressBarProps {
  value: number;
  max: number;
  color?: 'blue' | 'green' | 'orange' | 'red' | 'purple';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

const colorMap = {
  blue: 'bg-blue-500',
  green: 'bg-emerald-500',
  orange: 'bg-orange-500',
  red: 'bg-red-500',
  purple: 'bg-purple-500',
};

const sizeMap = {
  sm: 'h-1',
  md: 'h-2',
  lg: 'h-3',
};

export function ProgressBar({ value, max, color = 'blue', size = 'md', showLabel = false, className }: ProgressBarProps) {
  const percent = Math.min(Math.max((value / max) * 100, 0), 100);
  const isOverflow = value > max;

  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between text-xs text-slate-400 mb-1">
          <span>{value.toFixed(0)}</span>
          <span>{max.toFixed(0)}</span>
        </div>
      )}
      <div className={cn('w-full bg-slate-800 rounded-full overflow-hidden', sizeMap[size])}>
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500',
            isOverflow ? 'bg-red-500' : colorMap[color]
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
