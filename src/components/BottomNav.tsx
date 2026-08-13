import React from 'react';
import { Home, Shield, HeartPulse, CheckSquare, FileText, Phone, AlertTriangle } from 'lucide-react';
import { ActiveTab } from '../types';

interface BottomNavProps {
  activeTab: ActiveTab;
  onChangeTab: (tab: ActiveTab) => void;
  onOpenEmergencyMode: () => void;
  kitProgress: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onChangeTab,
  onOpenEmergencyMode,
  kitProgress
}) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'disasters', label: 'Disasters', icon: Shield },
    { id: 'firstaid', label: 'First Aid', icon: HeartPulse },
    {
      id: 'checklist',
      label: 'Kit Checklist',
      icon: CheckSquare,
      badge: kitProgress > 0 && kitProgress < 100 ? `${kitProgress}%` : undefined
    },
    { id: 'plan', label: 'Safety Plan', icon: FileText },
    { id: 'contacts', label: 'Contacts', icon: Phone }
  ];

  return (
    <>
      {/* Desktop Top Tabs Bar */}
      <div className="hidden md:block bg-slate-900 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-1 py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onChangeTab(item.id as ActiveTab)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-red-600/15 text-red-400 border border-red-500/30 shadow-inner'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-red-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-1 text-[10px] px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-300 border border-red-500/30">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800 shadow-2xl">
        <div className="grid grid-cols-6 h-16 items-center px-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onChangeTab(item.id as ActiveTab)}
                className={`flex flex-col items-center justify-center py-1 rounded-lg transition-colors relative ${
                  isActive ? 'text-red-400 font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-red-400 scale-110' : ''}`} />
                <span className="text-[10px] mt-0.5 leading-tight tracking-tight truncate max-w-[55px]">
                  {item.label}
                </span>
                {item.badge && (
                  <span className="absolute top-0.5 right-1 text-[8px] px-1 py-0.2 rounded-full bg-red-600 text-white font-bold">
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <span className="absolute bottom-0 w-8 h-0.5 bg-red-500 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
