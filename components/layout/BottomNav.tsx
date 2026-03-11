'use client';

import { useCentaureStore } from '@/store/centaureStore';
import type { ModuleKey } from '@/types';
import { LayoutDashboard, Flame, BookOpen, Dumbbell, Globe, Brain } from 'lucide-react';
import { cn } from '@/components/ui/cn';

const navItems = [
  { key: 'dashboard' as ModuleKey, icon: <LayoutDashboard size={20} />, label: 'Home', color: 'text-slate-300' },
  { key: 'fuel' as ModuleKey, icon: <Flame size={20} />, label: 'Fuel', color: 'text-orange-400' },
  { key: 'forge' as ModuleKey, icon: <Dumbbell size={20} />, label: 'Forge', color: 'text-emerald-400' },
  { key: 'atelier' as ModuleKey, icon: <BookOpen size={20} />, label: 'Atelier', color: 'text-blue-400' },
  { key: 'pulse' as ModuleKey, icon: <Globe size={20} />, label: 'Pulse', color: 'text-purple-400' },
  { key: 'logic' as ModuleKey, icon: <Brain size={20} />, label: 'Logic', color: 'text-red-400' },
];

export function BottomNav() {
  const { activeModule, setActiveModule } = useCentaureStore();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800/50 md:hidden">
      <div className="flex items-center justify-around px-2 py-2 pb-safe">
        {navItems.map((item) => {
          const isActive = activeModule === item.key;
          return (
            <button
              key={item.key}
              onClick={() => setActiveModule(item.key)}
              className={cn(
                'flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all duration-150',
                isActive ? 'bg-slate-800/80' : 'text-slate-500 hover:text-slate-300'
              )}
            >
              <div className={cn(isActive ? item.color : 'text-current', 'transition-colors')}>
                {item.icon}
              </div>
              <span className={cn('text-[10px] font-medium', isActive ? 'text-white' : '')}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
