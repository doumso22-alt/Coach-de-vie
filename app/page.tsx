'use client';

import { useCentaureStore } from '@/store/centaureStore';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Dashboard } from '@/modules/Dashboard';
import { Fuel } from '@/modules/Fuel';
import { LaForge } from '@/modules/LaForge';
import { Atelier } from '@/modules/Atelier';
import { Pulse } from '@/modules/Pulse';
import { Logic } from '@/modules/Logic';

export default function CentaureOS() {
  const { activeModule } = useCentaureStore();

  const renderModule = () => {
    switch (activeModule) {
      case 'fuel': return <Fuel />;
      case 'atelier': return <Atelier />;
      case 'forge': return <LaForge />;
      case 'pulse': return <Pulse />;
      case 'logic': return <Logic />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      {/* Sidebar — desktop only */}
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
          {renderModule()}
        </main>
      </div>

      {/* Bottom nav — mobile only */}
      <BottomNav />
    </div>
  );
}
