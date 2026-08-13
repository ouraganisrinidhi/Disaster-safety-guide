import React, { useState } from 'react';
import {
  CheckSquare,
  Square,
  Plus,
  RotateCcw,
  Sparkles,
  Printer,
  ShieldCheck,
  CheckCircle2,
  Trash2
} from 'lucide-react';
import { KitItem } from '../types';

interface KitChecklistViewProps {
  items: KitItem[];
  onToggleItem: (id: string) => void;
  onAddItem: (label: string, category: KitItem['category']) => void;
  onDeleteItem: (id: string) => void;
  onResetItems: () => void;
}

export const KitChecklistView: React.FC<KitChecklistViewProps> = ({
  items,
  onToggleItem,
  onAddItem,
  onDeleteItem,
  onResetItems
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [newItemLabel, setNewItemLabel] = useState<string>('');
  const [newItemCategory, setNewItemCategory] = useState<KitItem['category']>('Essential');
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  const categories = ['All', 'Essential', 'Medical', 'Tools & Light', 'Food & Water', 'Documents & Cash', 'Sanitation & Clothing', 'Custom'];

  const filteredItems = items.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  const completedCount = items.filter((i) => i.completed).length;
  const totalCount = items.length;
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemLabel.trim()) return;
    onAddItem(newItemLabel.trim(), newItemCategory);
    setNewItemLabel('');
    setShowAddModal(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* Header & Progress Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <CheckSquare className="w-6 h-6 text-emerald-400" />
              <h1 className="text-2xl font-extrabold text-white">Emergency Kit Go-Bag Checklist</h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Interactive 72-hour disaster prep kit. Saved locally on your device for offline access.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Custom Item</span>
            </button>

            <button
              onClick={handlePrint}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
              title="Print Packing List"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar & Stat Badges */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Pack Preparedness Level</span>
            </span>
            <span className="text-emerald-400 text-sm">{completedCount} / {totalCount} Packed ({percentage}%)</span>
          </div>

          <div className="w-full h-3.5 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 rounded-full transition-all duration-500 shadow-md"
              style={{ width: `${percentage}%` }}
            />
          </div>

          {percentage === 100 && (
            <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-300 text-xs font-semibold flex items-center gap-2 mt-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Awesome! Your Emergency Go-Bag is 100% complete and ready for disaster survival.</span>
            </div>
          )}
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Checklist Grid */}
      <div className="space-y-2.5">
        {filteredItems.length === 0 && (
          <div className="text-center py-12 bg-slate-900 rounded-2xl border border-slate-800 text-slate-400">
            <p className="text-sm">No items found in "{selectedCategory}"</p>
          </div>
        )}

        {filteredItems.map((item) => (
          <div
            key={item.id}
            className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
              item.completed
                ? 'bg-slate-950/90 border-emerald-500/30 text-slate-400'
                : 'bg-slate-900 border-slate-800 text-slate-100 hover:border-slate-700'
            }`}
          >
            <button
              onClick={() => onToggleItem(item.id)}
              className="flex items-start gap-3 text-left flex-1"
            >
              {item.completed ? (
                <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <Square className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
              )}
              <div>
                <span className={`text-xs sm:text-sm font-semibold block ${item.completed ? 'line-through text-slate-500' : 'text-slate-100'}`}>
                  {item.label}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-medium inline-block mt-1">
                  {item.category}
                </span>
              </div>
            </button>

            {item.category === 'Custom' && (
              <button
                onClick={() => onDeleteItem(item.id)}
                className="p-1.5 text-slate-500 hover:text-rose-400 transition-colors"
                title="Delete item"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Reset Checklist Action */}
      <div className="pt-4 flex justify-between items-center text-xs text-slate-400 border-t border-slate-800">
        <span>Checklist automatically saves to local browser memory</span>
        <button
          onClick={() => {
            if (window.confirm('Reset all kit checklist items to default?')) {
              onResetItems();
            }
          }}
          className="text-slate-400 hover:text-rose-400 flex items-center gap-1 font-semibold"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Checklist</span>
        </button>
      </div>

      {/* Add Custom Item Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white">Add Custom Item to Emergency Kit</h3>
            
            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Item Name / Description</label>
                <input
                  type="text"
                  value={newItemLabel}
                  onChange={(e) => setNewItemLabel(e.target.value)}
                  placeholder="e.g. Baby formula, Spare glasses, Solar power station..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-emerald-500"
                  autoFocus
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Category</label>
                <select
                  value={newItemCategory}
                  onChange={(e) => setNewItemCategory(e.target.value as KitItem['category'])}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none"
                >
                  <option value="Essential">Essential</option>
                  <option value="Medical">Medical</option>
                  <option value="Tools & Light">Tools & Light</option>
                  <option value="Food & Water">Food & Water</option>
                  <option value="Documents & Cash">Documents & Cash</option>
                  <option value="Sanitation & Clothing">Sanitation & Clothing</option>
                  <option value="Custom">Custom</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                >
                  Save Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
