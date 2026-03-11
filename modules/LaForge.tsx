'use client';

import { useState } from 'react';
import { useCentaureStore } from '@/store/centaureStore';
import { BentoCard } from '@/components/ui/BentoCard';
import { Dumbbell, TrendingUp, Minus, Camera, Plus, CheckCircle2 } from 'lucide-react';

const mockWeekPlan = [
  { day: 'Lun', session: 'Push A', done: true },
  { day: 'Mar', session: 'Pull A', done: true },
  { day: 'Mer', session: 'Repos', done: true, isRest: true },
  { day: 'Jeu', session: 'Legs A', done: false },
  { day: 'Ven', session: 'Push B', done: false },
  { day: 'Sam', session: 'Pull B', done: false },
  { day: 'Dim', session: 'Repos', done: false, isRest: true },
];

export function LaForge() {
  const { workoutSessions } = useCentaureStore();
  const [activeTab, setActiveTab] = useState<'planning' | 'logger' | 'history'>('planning');

  return (
    <div className="p-6 space-y-6">
      {/* Tabs */}
      <div className="flex gap-2">
        {(['planning', 'logger', 'history'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize ${
              activeTab === tab
                ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-400'
                : 'bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab === 'planning' ? 'Planning' : tab === 'logger' ? 'Logger' : 'Historique'}
          </button>
        ))}
        <button className="ml-auto flex items-center gap-2 px-4 py-2 bg-slate-800/60 border border-slate-700/50 text-slate-300 rounded-xl text-sm hover:bg-slate-700/60 transition-all">
          <Camera size={15} />
          Scanner séance
        </button>
      </div>

      {activeTab === 'planning' && (
        <div className="space-y-4">
          {/* Weekly Calendar */}
          <BentoCard>
            <p className="text-xs text-emerald-400 font-mono uppercase tracking-wider mb-4">Semaine en cours</p>
            <div className="grid grid-cols-7 gap-2">
              {mockWeekPlan.map((day, i) => (
                <div
                  key={i}
                  className={`flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-all ${
                    day.done
                      ? day.isRest
                        ? 'bg-slate-800/40 border-slate-700/30'
                        : 'bg-emerald-500/10 border-emerald-500/20'
                      : day.isRest
                      ? 'bg-slate-800/20 border-slate-700/20'
                      : 'bg-slate-800/40 border-slate-700/30 hover:border-emerald-500/20 cursor-pointer'
                  }`}
                >
                  <span className="text-xs text-slate-500">{day.day}</span>
                  {day.done && !day.isRest ? (
                    <CheckCircle2 size={16} className="text-emerald-400" />
                  ) : day.isRest ? (
                    <Minus size={16} className="text-slate-600" />
                  ) : (
                    <Dumbbell size={16} className="text-slate-400" />
                  )}
                  <span className="text-[10px] text-center text-slate-400 leading-tight">{day.session}</span>
                </div>
              ))}
            </div>
          </BentoCard>
        </div>
      )}

      {activeTab === 'logger' && (
        <div className="space-y-4">
          <BentoCard glow="green">
            <p className="text-xs text-emerald-400 font-mono uppercase tracking-wider mb-4">Logger une séance</p>
            <div className="space-y-3">
              <input
                placeholder="Nom de la séance (ex: Push Day A)"
                className="w-full bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Durée (min)"
                  className="bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
                />
                <input
                  type="number"
                  placeholder="Calories brûlées"
                  className="bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
                />
              </div>
              <p className="text-xs text-slate-500 mt-2">Exercices — tapez ou scannez une photo</p>
              <button className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-slate-700 rounded-xl text-slate-500 hover:text-slate-300 hover:border-slate-500 transition-all text-sm">
                <Plus size={16} />
                Ajouter un exercice
              </button>
            </div>
            <button className="mt-4 w-full py-2.5 bg-emerald-500 text-white rounded-xl text-sm font-semibold hover:bg-emerald-600 transition-all">
              Enregistrer la séance
            </button>
          </BentoCard>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-3">
          {workoutSessions.map((session) => (
            <BentoCard key={session.id} glow="green">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-white font-semibold">{session.name}</p>
                  <p className="text-slate-500 text-xs">
                    {new Date(session.date).toLocaleDateString('fr-FR')} · {session.durationMinutes}min · {session.caloriesBurned} kcal
                  </p>
                </div>
                <Dumbbell size={18} className="text-emerald-400" />
              </div>

              <div className="space-y-2">
                {session.exercises.map((ex) => (
                  <div key={ex.id} className="bg-slate-800/40 rounded-lg px-3 py-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-white">{ex.name}</span>
                      {ex.isProgressing ? (
                        <div className="flex items-center gap-1 text-emerald-400 text-xs">
                          <TrendingUp size={12} />
                          <span>Progression</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-yellow-400 text-xs">
                          <Minus size={12} />
                          <span>Stagnation</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      {ex.sets.map((set) => (
                        <span key={set.setNumber} className="text-xs font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                          {set.weight}kg×{set.reps}
                        </span>
                      ))}
                    </div>
                    {!ex.isProgressing && (
                      <p className="text-xs text-yellow-400/80 mt-1.5">
                        → Modifier une variable : charge, volume ou repos
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {session.notes && (
                <p className="text-xs text-slate-500 mt-2 italic">"{session.notes}"</p>
              )}
            </BentoCard>
          ))}
        </div>
      )}
    </div>
  );
}
