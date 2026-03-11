'use client';

import { useCentaureStore } from '@/store/centaureStore';
import { Bell, Settings } from 'lucide-react';

const moduleNames: Record<string, string> = {
  dashboard: 'Dashboard',
  fuel: 'Fuel — Alimentation',
  atelier: 'Atelier — Écriture & Learning',
  forge: 'La Forge — Sport',
  pulse: 'Pulse — Anglais',
  logic: 'Logic — Premiers Principes',
};

export function Header() {
  const { activeModule, remainingCalories, totalBudget } = useCentaureStore();
  const remaining = remainingCalories();
  const budget = totalBudget();

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800/50 bg-slate-950/60 backdrop-blur-sm">
      <div>
        <h1 className="text-sm font-semibold text-white">{moduleNames[activeModule]}</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>
      </div>

      <div className="flex items-center gap-4">
        {/* Global calorie indicator */}
        <div className="hidden sm:flex items-center gap-2 bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-1.5">
          <div className={`w-2 h-2 rounded-full ${remaining > 0 ? 'bg-emerald-400' : 'bg-red-400'}`} />
          <span className="text-xs text-slate-300 font-mono">
            <span className={remaining > 0 ? 'text-emerald-400' : 'text-red-400'}>
              {remaining > 0 ? '+' : ''}{remaining.toFixed(0)}
            </span>
            <span className="text-slate-500"> / {budget} kcal</span>
          </span>
        </div>

        <button className="w-8 h-8 rounded-lg bg-slate-800/60 border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-slate-700/60 transition-all">
          <Bell size={15} />
        </button>
        <button className="w-8 h-8 rounded-lg bg-slate-800/60 border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-slate-700/60 transition-all">
          <Settings size={15} />
        </button>
        <button className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
          C
        </button>
      </div>
    </header>
  );
}
