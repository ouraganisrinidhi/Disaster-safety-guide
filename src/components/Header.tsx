import React from 'react';
import { ShieldAlert, Search, Moon, Sun, Download, AlertOctagon } from 'lucide-react';
import { ConnectionStatusBadge } from './OfflineIndicator';
import appIconImg from '../assets/images/app_icon_pwa_1786340229530.jpg';

interface HeaderProps {
  onOpenEmergencyMode: () => void;
  onOpenSearch: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  canInstallPWA: boolean;
  onInstallPWA: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenEmergencyMode,
  onOpenSearch,
  theme,
  onToggleTheme,
  canInstallPWA,
  onInstallPWA
}) => {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-slate-900/90 dark:bg-slate-950/90 border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="relative group">
            <img
              src={appIconImg}
              alt="Disaster Safety Guide Logo"
              className="w-10 h-10 rounded-xl object-cover ring-2 ring-red-500/40 shadow-lg shadow-red-500/20"
              referrerPolicy="no-referrer"
            />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                <span>Disaster Safety Guide</span>
              </h1>
            </div>
            <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
              Offline-First Emergency Guidance & Preparedness
            </p>
          </div>
        </div>

        {/* Center: Offline Status Badge */}
        <div className="hidden md:flex items-center">
          <ConnectionStatusBadge />
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          
          {/* Quick Offline Search Button */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700/80 transition-colors"
            title="Search disaster guides offline"
          >
            <Search className="w-4 h-4 text-red-400" />
            <span className="hidden sm:inline">Search Guides</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-400" />
            )}
          </button>

          {/* PWA Install Button (if available) */}
          {canInstallPWA && (
            <button
              onClick={onInstallPWA}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md transition-all animate-pulse"
              title="Install App for Offline Desktop/Mobile Use"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Install App</span>
            </button>
          )}

          {/* Emergency Mode Button - Prominent High Visibility */}
          <button
            onClick={onOpenEmergencyMode}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-600/30 ring-2 ring-red-400/50 hover:scale-105 active:scale-95 transition-all"
            title="Open Emergency Panic Mode"
          >
            <AlertOctagon className="w-4 h-4 text-white animate-bounce" />
            <span>EMERGENCY MODE</span>
          </button>

        </div>
      </div>

      {/* Mobile Connection Status Bar */}
      <div className="md:hidden px-4 py-1 bg-slate-950/80 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
        <ConnectionStatusBadge compact />
        <span className="text-slate-400 font-medium">100% Offline Capable</span>
      </div>
    </header>
  );
};
