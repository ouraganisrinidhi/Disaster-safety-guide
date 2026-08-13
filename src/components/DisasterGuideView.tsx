import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileCheck,
  Flame,
  Droplet,
  Compass,
  ArrowLeft,
  Share2,
  Printer,
  ChevronRight,
  ShieldCheck,
  CheckSquare
} from 'lucide-react';
import { DISASTER_GUIDES } from '../data/disasterData';
import { DisasterGuide, DisasterId } from '../types';

interface DisasterGuideViewProps {
  initialDisasterId?: string;
  onNavigateTab?: (tab: string) => void;
}

export const DisasterGuideView: React.FC<DisasterGuideViewProps> = ({
  initialDisasterId = 'earthquake',
  onNavigateTab
}) => {
  const [selectedId, setSelectedId] = useState<DisasterId>(
    (initialDisasterId as DisasterId) || 'earthquake'
  );
  const [activeTab, setActiveTab] = useState<'overview' | 'before' | 'during' | 'after' | 'dos_donts' | 'special'>('overview');

  useEffect(() => {
    if (initialDisasterId && DISASTER_GUIDES.some((g) => g.id === initialDisasterId)) {
      setSelectedId(initialDisasterId as DisasterId);
    }
  }, [initialDisasterId]);

  const guide = DISASTER_GUIDES.find((g) => g.id === selectedId) || DISASTER_GUIDES[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* Selector Tabs for all 6 Disasters */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-2 shadow-lg overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {DISASTER_GUIDES.map((item) => {
            const isSelected = item.id === selectedId;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setSelectedId(item.id);
                  setActiveTab('overview');
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                  isSelected
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                    : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700/80'
                }`}
              >
                <span>{item.title.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Guide Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 shadow-xl">
        <div className="relative h-48 sm:h-64 w-full">
          <img
            src={guide.image}
            alt={guide.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/30 border border-red-500/40 text-red-300 text-xs font-bold backdrop-blur-md mb-2">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>100% Offline Guide</span>
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{guide.title}</h1>
              <p className="text-sm font-semibold text-red-400 mt-1">{guide.tagline}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="px-3.5 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-700 backdrop-blur-md flex items-center gap-1.5"
                title="Print this guide for emergency binder"
              >
                <Printer className="w-4 h-4 text-slate-400" />
                <span className="hidden sm:inline">Print Guide</span>
              </button>
            </div>
          </div>
        </div>

        {/* Inner Section Navigation Tabs */}
        <div className="px-6 py-3 bg-slate-950 border-t border-slate-800/80 flex gap-2 overflow-x-auto text-xs font-bold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3.5 py-2 rounded-lg transition-colors ${
              activeTab === 'overview'
                ? 'bg-red-600/20 text-red-400 border border-red-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Overview
          </button>

          <button
            onClick={() => setActiveTab('before')}
            className={`px-3.5 py-2 rounded-lg transition-colors ${
              activeTab === 'before'
                ? 'bg-red-600/20 text-red-400 border border-red-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            BEFORE
          </button>

          <button
            onClick={() => setActiveTab('during')}
            className={`px-3.5 py-2 rounded-lg transition-colors ${
              activeTab === 'during'
                ? 'bg-red-600/20 text-red-400 border border-red-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            DURING
          </button>

          <button
            onClick={() => setActiveTab('after')}
            className={`px-3.5 py-2 rounded-lg transition-colors ${
              activeTab === 'after'
                ? 'bg-red-600/20 text-red-400 border border-red-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            AFTER
          </button>

          <button
            onClick={() => setActiveTab('dos_donts')}
            className={`px-3.5 py-2 rounded-lg transition-colors ${
              activeTab === 'dos_donts'
                ? 'bg-red-600/20 text-red-400 border border-red-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Do's & Don'ts
          </button>

          {(guide.fireExtinguisherUsage ||
            guide.evacuationGuidelines ||
            guide.waterSafety ||
            guide.smokeSafety ||
            guide.safeLocations) && (
            <button
              onClick={() => setActiveTab('special')}
              className={`px-3.5 py-2 rounded-lg transition-colors ${
                activeTab === 'special'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Special Rules
            </button>
          )}
        </div>
      </div>

      {/* Tab Contents */}
      <div className="space-y-6">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fade-in">
            
            {/* What is it card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-red-400" />
                <span>What is a {guide.title.split(' ')[0]}?</span>
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {guide.whatIsIt}
              </p>
            </div>

            {/* Warning Signs */}
            {guide.warningSigns && guide.warningSigns.length > 0 && (
              <div className="bg-amber-950/30 border border-amber-500/40 rounded-2xl p-6 space-y-3">
                <h3 className="text-base font-bold text-amber-300 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                  <span>Early Warning Signs</span>
                </h3>
                <ul className="space-y-2">
                  {guide.warningSigns.map((sign, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-amber-100/90">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Emergency Checklist Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <CheckSquare className="w-5 h-5 text-emerald-400" />
                  <span>Essential Go-Bag Prep for {guide.title.split(' ')[0]}</span>
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {guide.emergencyChecklist.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-200 flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* BEFORE TAB */}
        {activeTab === 'before' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 animate-fade-in">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-400" />
              <span>BEFORE: Preparedness Steps</span>
            </h2>
            <div className="space-y-3">
              {guide.before.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
                  <span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DURING TAB */}
        {activeTab === 'during' && (
          <div className="bg-slate-900 border border-red-500/40 rounded-2xl p-6 space-y-4 animate-fade-in">
            <h2 className="text-lg font-bold text-red-400 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" />
              <span>DURING: Immediate Action Rules</span>
            </h2>
            <div className="space-y-3">
              {guide.during.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-red-950/30 border border-red-500/30">
                  <span className="w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 shadow-md">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AFTER TAB */}
        {activeTab === 'after' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 animate-fade-in">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>AFTER: Post-Disaster Recovery & Safety</span>
            </h2>
            <div className="space-y-3">
              {guide.after.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DO'S & DON'TS TAB */}
        {activeTab === 'dos_donts' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
            
            {/* Do's */}
            <div className="bg-emerald-950/20 border border-emerald-500/40 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>DO'S (Safe Practices)</span>
              </h2>
              <div className="space-y-3">
                {guide.dos.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-xs sm:text-sm text-emerald-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Don'ts */}
            <div className="bg-rose-950/20 border border-rose-500/40 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-rose-300 flex items-center gap-2">
                <XCircle className="w-5 h-5 text-rose-400" />
                <span>DON'TS (Dangerous Actions)</span>
              </h2>
              <div className="space-y-3">
                {guide.donts.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-rose-950/40 border border-rose-800/60 text-xs sm:text-sm text-rose-100">
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* SPECIAL RULES TAB */}
        {activeTab === 'special' && (
          <div className="space-y-6 animate-fade-in">
            
            {/* Fire Extinguisher PASS Guide */}
            {guide.fireExtinguisherUsage && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-lg font-bold text-amber-400 flex items-center gap-2">
                  <Flame className="w-5 h-5" />
                  <span>{guide.fireExtinguisherUsage.title}</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {guide.fireExtinguisherUsage.steps.map((item, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                      <span className="text-sm font-extrabold text-amber-400 block">{item.step}</span>
                      <p className="text-xs text-slate-300">{item.instruction}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Smoke Safety */}
            {guide.smokeSafety && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  <span>Smoke Safety Rules</span>
                </h3>
                <ul className="space-y-2">
                  {guide.smokeSafety.map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Evacuation Guidelines */}
            {guide.evacuationGuidelines && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Compass className="w-5 h-5 text-blue-400" />
                  <span>Evacuation Procedures</span>
                </h3>
                <ul className="space-y-2">
                  {guide.evacuationGuidelines.map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Water Safety */}
            {guide.waterSafety && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Droplet className="w-5 h-5 text-teal-400" />
                  <span>Water Purification & Safety</span>
                </h3>
                <ul className="space-y-2">
                  {guide.waterSafety.map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1.5 shrink-0" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tsunami Safe Locations */}
            {guide.safeLocations && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Compass className="w-5 h-5 text-emerald-400" />
                  <span>Designated Safe High-Ground Locations</span>
                </h3>
                <ul className="space-y-2">
                  {guide.safeLocations.map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>
        )}

      </div>

    </div>
  );
};
