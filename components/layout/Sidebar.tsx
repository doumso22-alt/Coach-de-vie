'use client';

import { useCentaureStore } from '@/store/centaureStore';
import type { ModuleKey } from '@/types';
import {
  LayoutDashboard,
  Flame,
  BookOpen,
  Dumbbell,
  Globe,
  Brain,
  ChevronLeft,
  ChevronRight,
  Zap,
} from 'lucide-react';
import { cn } from '@/components/ui/cn';

interface NavItem {
  key: ModuleKey;
  label: string;
  icon: React.ReactNode;
  description: string;
  accentColor: string;
  dotColor: string;
}

const navItems: NavItem[] = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard size={18} />,
    description: 'Vue globale',
    accentColor: 'text-slate-300',
    dotColor: 'bg-slate-400',
  },
  {
    key: 'fuel',
    label: 'Fuel',
    icon: <Flame size={18} />,
    description: 'Alimentation',
    accentColor: 'text-orange-400',
    dotColor: 'bg-orange-400',
  },
  {
    key: 'atelier',
    label: 'Atelier',
    icon: <BookOpen size={18} />,
    description: 'Écriture & Learn',
    accentColor: 'text-blue-400',
    dotColor: 'bg-blue-400',
  },
  {
    key: 'forge',
    label: 'La Forge',
    icon: <Dumbbell size={18} />,
    description: 'Sport',
    accentColor: 'text-emerald-400',
    dotColor: 'bg-emerald-400',
  },
  {
    key: 'pulse',
    label: 'Pulse',
    icon: <Globe size={18} />,
    description: 'Anglais',
    accentColor: 'text-purple-400',
    dotColor: 'bg-purple-400',
  },
  {
    key: 'logic',
    label: 'Logic',
    icon: <Brain size={18} />,
    description: 'Premiers Principes',
    accentColor: 'text-red-400',
    dotColor: 'bg-red-400',
  },
];

export function Sidebar() {
  const { activeModule, setActiveModule, isSidebarCollapsed, toggleSidebar } = useCentaureStore();

  return (
    <aside
      className={cn(
        'flex flex-col h-full bg-slate-950/80 backdrop-blur-xl border-r border-slate-800/50 transition-all duration-300',
        isSidebarCollapsed ? 'w-16' : 'w-56'
      )}
    >
      {/* Logo */}
      <div className={cn(
        'flex items-center gap-3 px-4 py-5 border-b border-slate-800/50',
        isSidebarCollapsed && 'justify-center px-0'
      )}>
        <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
          <Zap size={16} className="text-white" />
        </div>
        {!isSidebarCollapsed && (
          <div>
            <p className="text-sm font-bold text-white tracking-wide">CENTAURE</p>
            <p className="text-xs text-slate-500 tracking-widest">OS v1.0</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 space-y-1 px-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = activeModule === item.key;
          return (
            <button
              key={item.key}
              onClick={() => setActiveModule(item.key)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 group',
                isSidebarCollapsed && 'justify-center px-0',
                isActive
                  ? 'bg-slate-800/80 text-white'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              )}
              title={isSidebarCollapsed ? item.label : undefined}
            >
              {/* Active indicator */}
              <div className={cn(
                'flex-shrink-0 transition-colors duration-150',
                isActive ? item.accentColor : 'text-current'
              )}>
                {item.icon}
              </div>

              {!isSidebarCollapsed && (
                <div className="text-left flex-1 min-w-0">
                  <p className={cn(
                    'text-sm font-medium leading-none',
                    isActive ? 'text-white' : ''
                  )}>
                    {item.label}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">{item.description}</p>
                </div>
              )}

              {isActive && !isSidebarCollapsed && (
                <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', item.dotColor)} />
              )}
            </button>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="border-t border-slate-800/50 p-2">
        <button
          onClick={toggleSidebar}
          className="w-full flex items-center justify-center p-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800/40 transition-all duration-150"
        >
          {isSidebarCollapsed ? <ChevronRight size={16} /> : (
            <div className="flex items-center gap-2">
              <ChevronLeft size={16} />
              <span className="text-xs">Réduire</span>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}
