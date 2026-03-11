'use client';

import { useState } from 'react';
import { useCentaureStore } from '@/store/centaureStore';
import { BentoCard } from '@/components/ui/BentoCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Flame, Plus, Camera, Trash2 } from 'lucide-react';
import type { FoodEntry } from '@/types';

export function Fuel() {
  const {
    foodEntries,
    currentCalories,
    basalCalories,
    sportCaloriesToday,
    addFoodEntry,
    removeFoodEntry,
    totalBudget,
    remainingCalories,
  } = useCentaureStore();

  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState({ name: '', calories: '', proteins: '', carbs: '', fats: '' });

  const budget = totalBudget();
  const remaining = remainingCalories();

  const totalProteins = foodEntries.reduce((s, e) => s + e.proteins, 0);
  const totalCarbs = foodEntries.reduce((s, e) => s + e.carbs, 0);
  const totalFats = foodEntries.reduce((s, e) => s + e.fats, 0);

  const handleAdd = () => {
    if (!form.name || !form.calories) return;
    const entry: FoodEntry = {
      id: Date.now().toString(),
      name: form.name,
      calories: parseFloat(form.calories),
      proteins: parseFloat(form.proteins) || 0,
      carbs: parseFloat(form.carbs) || 0,
      fats: parseFloat(form.fats) || 0,
      timestamp: new Date(),
      source: 'manual',
    };
    addFoodEntry(entry);
    setForm({ name: '', calories: '', proteins: '', carbs: '', fats: '' });
    setShowAddForm(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Budget Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <BentoCard className="lg:col-span-2" glow="orange">
          <div className="flex items-center gap-2 mb-2">
            <Flame size={16} className="text-orange-400" />
            <span className="text-xs text-orange-400 font-mono uppercase tracking-wider">Budget Calorique</span>
          </div>
          <div className="flex items-end justify-between mb-3">
            <div>
              <p className="text-3xl font-bold font-mono text-white">{currentCalories}</p>
              <p className="text-slate-400 text-sm">/ {budget} kcal</p>
            </div>
            <div className="text-right">
              <p className={`text-xl font-bold font-mono ${remaining > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {remaining > 0 ? '+' : ''}{remaining.toFixed(0)}
              </p>
              <p className="text-xs text-slate-500">restant</p>
            </div>
          </div>
          <ProgressBar
            value={currentCalories}
            max={budget}
            color={remaining > 200 ? 'green' : remaining > 0 ? 'orange' : 'red'}
            size="lg"
          />
          <div className="flex gap-4 mt-3 text-xs text-slate-500">
            <span>Base: <span className="text-slate-300">{basalCalories} kcal</span></span>
            <span>Sport: <span className="text-emerald-400">+{sportCaloriesToday} kcal</span></span>
          </div>
        </BentoCard>

        <BentoCard glow="blue">
          <p className="text-xs text-blue-400 font-mono uppercase tracking-wider mb-3">Macros du jour</p>
          <div className="space-y-3">
            {[
              { label: 'Protéines', value: totalProteins, target: 180, color: 'bg-blue-500', unit: 'g' },
              { label: 'Glucides', value: totalCarbs, target: 250, color: 'bg-orange-500', unit: 'g' },
              { label: 'Lipides', value: totalFats, target: 80, color: 'bg-yellow-500', unit: 'g' },
            ].map((macro) => (
              <div key={macro.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">{macro.label}</span>
                  <span className="text-slate-300 font-mono">{macro.value.toFixed(0)}g / {macro.target}g</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${macro.color}`}
                    style={{ width: `${Math.min((macro.value / macro.target) * 100, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </BentoCard>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-4 py-2 bg-orange-500/20 border border-orange-500/30 text-orange-400 rounded-xl text-sm font-medium hover:bg-orange-500/30 transition-all"
        >
          <Plus size={16} />
          Ajouter un aliment
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-800/60 border border-slate-700/50 text-slate-300 rounded-xl text-sm font-medium hover:bg-slate-700/60 transition-all">
          <Camera size={16} />
          Scanner (Vision IA)
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <BentoCard className="animate-fade-in">
          <p className="text-sm font-semibold text-white mb-4">Nouvel aliment</p>
          <div className="grid grid-cols-2 gap-3">
            <input
              placeholder="Nom de l'aliment"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="col-span-2 bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500/50"
            />
            <input
              type="number"
              placeholder="Calories (kcal)"
              value={form.calories}
              onChange={(e) => setForm({ ...form, calories: e.target.value })}
              className="bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500/50"
            />
            <input
              type="number"
              placeholder="Protéines (g)"
              value={form.proteins}
              onChange={(e) => setForm({ ...form, proteins: e.target.value })}
              className="bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50"
            />
            <input
              type="number"
              placeholder="Glucides (g)"
              value={form.carbs}
              onChange={(e) => setForm({ ...form, carbs: e.target.value })}
              className="bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500/50"
            />
            <input
              type="number"
              placeholder="Lipides (g)"
              value={form.fats}
              onChange={(e) => setForm({ ...form, fats: e.target.value })}
              className="bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50"
            />
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={handleAdd} className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-all">
              Ajouter
            </button>
            <button onClick={() => setShowAddForm(false)} className="px-4 py-2 bg-slate-800 text-slate-400 rounded-lg text-sm hover:bg-slate-700 transition-all">
              Annuler
            </button>
          </div>
        </BentoCard>
      )}

      {/* Food Log */}
      <div>
        <h3 className="text-xs text-slate-500 uppercase tracking-wider mb-3 font-mono">Journal alimentaire</h3>
        <div className="space-y-2">
          {foodEntries.map((entry) => (
            <div
              key={entry.id}
              className="flex items-center justify-between bg-slate-900/60 border border-slate-800/50 rounded-xl px-4 py-3 hover:bg-slate-800/40 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${entry.source === 'vision' ? 'bg-orange-400' : 'bg-slate-500'}`} />
                <div>
                  <p className="text-sm text-white font-medium">{entry.name}</p>
                  <p className="text-xs text-slate-500">
                    P: {entry.proteins}g · G: {entry.carbs}g · L: {entry.fats}g
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-mono text-orange-400">{entry.calories} kcal</span>
                <button
                  onClick={() => removeFoodEntry(entry.id)}
                  className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
