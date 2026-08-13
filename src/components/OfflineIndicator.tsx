import React, { useEffect, useState } from 'react';
import { Wifi, WifiOff, ShieldCheck } from 'lucide-react';

export const OfflineIndicator: React.FC = () => {
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [showToast, setShowToast] = useState<boolean>(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowToast(true);
      const timer = setTimeout(() => setShowToast(false), 4000);
      return () => clearTimeout(timer);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowToast(true);
      const timer = setTimeout(() => setShowToast(false), 6000);
      return () => clearTimeout(timer);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <>
      {/* Toast popup when connectivity changes */}
      {showToast && (
        <div className="fixed top-20 right-4 z-50 animate-bounce max-w-sm">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl border text-sm font-semibold backdrop-blur-md ${
              isOnline
                ? 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200'
                : 'bg-red-950/90 border-red-500/50 text-red-200'
            }`}
          >
            {isOnline ? (
              <Wifi className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : (
              <WifiOff className="w-5 h-5 text-red-400 shrink-0" />
            )}
            <div>
              <p>{isOnline ? 'Back Online' : 'Offline Mode Active'}</p>
              <p className="text-xs font-normal opacity-90">
                {isOnline
                  ? 'All guides & updates connected.'
                  : 'Safety Guides, First Aid & Contacts available 100% offline.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const ConnectionStatusBadge: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

  useEffect(() => {
    const updateStatus = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);
    return () => {
      window.removeEventListener('online', updateStatus);
      window.removeEventListener('offline', updateStatus);
    };
  }, []);

  if (compact) {
    return (
      <div
        title={isOnline ? 'Connected to Network' : 'Working Offline - All Guides Available'}
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
          isOnline
            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
            : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
        }`}
      >
        <span
          className={`w-2 h-2 rounded-full ${
            isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
          }`}
        />
        <span>{isOnline ? 'Online' : 'Offline Mode'}</span>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold ${
        isOnline
          ? 'bg-emerald-950/40 text-emerald-300 border-emerald-800/60'
          : 'bg-amber-950/60 text-amber-200 border-amber-800/80'
      }`}
    >
      {isOnline ? (
        <>
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span>🟢 Online</span>
        </>
      ) : (
        <>
          <span className="inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
          <div className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>🔴 Offline Mode – Safety Guides Available</span>
          </div>
        </>
      )}
    </div>
  );
};
