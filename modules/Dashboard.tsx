'use client';

import { useCentaureStore } from '@/store/centaureStore';
import { BentoCard } from '@/components/ui/BentoCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Flame, Dumbbell, BookOpen, Globe, Brain, TrendingUp, Zap, Target } from 'lucide-react';

export function Dashboard() {
  const {
    currentCalories,
    basalCalories,
    sportCaloriesToday,
    workoutSessions,
    setActiveModule,
    remainingCalories,
    totalBudget,
  } = useCentaureStore();

  const remaining = remainingCalories();
  const budget = totalBudget();
  const lastSession = workoutSessions[workoutSessions.length - 1];

  const modules = [
    {
      key: 'fuel' as const,
      icon: <Flame size={20} className="text-orange-400" />,
      label: 'Fuel',
      subtitle: 'Alimentation',
      value: `${currentCalories} kcal`,
      detail: `Budget: ${budget} kcal`,
      color: 'orange' as const,
      progress: (currentCalories / budget) * 100,
    },
    {
      key: 'forge' as const,
      icon: <Dumbbell size={20} className="text-emerald-400" />,
      label: 'La Forge',
      subtitle: 'Sport',
      value: lastSession?.name ?? 'Aucune séance',
      detail: lastSession ? `${lastSession.exercises.length} exercices` : 'Planifier',
      color: 'green' as const,
      progress: lastSession ? 100 : 0,
    },
    {
      key: 'atelier' as const,
      icon: <BookOpen size={20} className="text-blue-400" />,
      label: 'Atelier',
      subtitle: 'Écriture & Learn',
      value: 'Prêt',
      detail: 'Importer du contenu',
      color: 'blue' as const,
      progress: 0,
    },
    {
      key: 'pulse' as const,
      icon: <Globe size={20} className="text-purple-400" />,
      label: 'Pulse',
      subtitle: 'Anglais',
      value: 'En attente',
      detail: 'Lier à l\'Atelier',
      color: 'purple' as const,
      progress: 0,
    },
    {
      key: 'logic' as const,
      icon: <Brain size={20} className="text-red-400" />,
      label: 'Logic',
      subtitle: 'Premiers Principes',
      value: 'Chat Socratique',
      detail: 'Déconstruire un concept',
      color: 'red' as const,
      progress: 0,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Hero Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <BentoCard className="lg:col-span-2" glow="blue">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Zap size={16} className="text-blue-400" />
                <span className="text-xs text-blue-400 font-mono uppercase tracking-wider">Status du jour</span>
              </div>
              <h2 className="text-2xl font-bold text-white">Bonne trajectoire</h2>
              <p className="text-slate-400 text-sm mt-1">Reste {remaining.toFixed(0)} kcal dans ton budget.</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold font-mono text-white">{Math.round((currentCalories / budget) * 100)}%</p>
              <p className="text-xs text-slate-500">budget utilisé</p>
            </div>
          </div>
          <ProgressBar value={currentCalories} max={budget} color="blue" size="md" />
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="text-center">
              <p className="text-lg font-bold font-mono text-white">{basalCalories}</p>
              <p className="text-xs text-slate-500">Métabolisme de base</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold font-mono text-emerald-400">+{sportCaloriesToday}</p>
              <p className="text-xs text-slate-500">Sport aujourd'hui</p>
            </div>
            <div className="text-center">
              <p className={`text-lg font-bold font-mono ${remaining > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {remaining > 0 ? '+' : ''}{remaining.toFixed(0)}
              </p>
              <p className="text-xs text-slate-500">Restant</p>
            </div>
          </div>
        </BentoCard>

        <BentoCard glow="green">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={16} className="text-emerald-400" />
            <span className="text-xs text-emerald-400 font-mono uppercase tracking-wider">Progression</span>
          </div>
          {lastSession ? (
            <>
              <p className="text-white font-semibold">{lastSession.name}</p>
              <p className="text-slate-400 text-xs mt-1">
                {new Date(lastSession.date).toLocaleDateString('fr-FR')}
              </p>
              <div className="mt-3 space-y-2">
                {lastSession.exercises.slice(0, 3).map((ex) => (
                  <div key={ex.id} className="flex items-center justify-between">
                    <span className="text-xs text-slate-300 truncate max-w-[120px]">{ex.name}</span>
                    <div className={`flex items-center gap-1 text-xs ${ex.isProgressing ? 'text-emerald-400' : 'text-yellow-400'}`}>
                      {ex.isProgressing ? '▲' : '→'}
                      <span>{ex.sets[0]?.weight}kg</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="text-slate-400 text-sm">Aucune séance récente</p>
          )}
        </BentoCard>
      </div>

      {/* Module Grid */}
      <div>
        <h3 className="text-xs text-slate-500 uppercase tracking-wider mb-3 font-mono">Modules</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {modules.map((mod) => (
            <BentoCard
              key={mod.key}
              glow={mod.color}
              onClick={() => setActiveModule(mod.key)}
              className="cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-3">
                {mod.icon}
                <Target size={12} className="text-slate-600 group-hover:text-slate-400 transition-colors" />
              </div>
              <p className="text-white font-semibold text-sm">{mod.label}</p>
              <p className="text-slate-500 text-xs mb-3">{mod.subtitle}</p>
              <p className="text-slate-300 text-xs font-mono">{mod.value}</p>
              <p className="text-slate-600 text-xs mt-1">{mod.detail}</p>
              {mod.progress > 0 && (
                <ProgressBar value={mod.progress} max={100} color={mod.color} size="sm" className="mt-3" />
              )}
            </BentoCard>
          ))}
        </div>
      </div>
    </div>
  );
}
