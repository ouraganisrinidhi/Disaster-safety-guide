import React from 'react';
import {
  ShieldAlert,
  AlertOctagon,
  HeartPulse,
  CheckSquare,
  FileText,
  PhoneCall,
  Activity,
  Waves,
  Wind,
  Flame,
  Mountain,
  Compass,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Smartphone
} from 'lucide-react';
import { DISASTER_GUIDES } from '../data/disasterData';
import { FIRST_AID_TOPICS } from '../data/firstAidData';
import { DEFAULT_EMERGENCY_CONTACTS } from '../data/emergencyContactsData';
import { ActiveTab, DisasterId } from '../types';

interface HomeDashboardProps {
  onNavigate: (tab: ActiveTab, targetId?: string) => void;
  onOpenEmergencyMode: () => void;
  kitCompletedCount: number;
  kitTotalCount: number;
  isSafetyPlanFilled: boolean;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  onNavigate,
  onOpenEmergencyMode,
  kitCompletedCount,
  kitTotalCount,
  isSafetyPlanFilled
}) => {
  const kitPercentage = kitTotalCount > 0 ? Math.round((kitCompletedCount / kitTotalCount) * 100) : 0;

  const disasterIconMap = {
    Activity,
    Waves,
    Wind,
    Flame,
    Mountain,
    Compass
  };

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-red-950/80 border border-slate-800 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 rounded-full bg-red-600/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Offline-First Disaster Guidance Engine</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Stay Safe. Stay Prepared.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-300 to-amber-300">
                Works 100% Offline.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Instant access to essential emergency safety guides, step-by-step first aid instructions, interactive kit checklists, and personal safety plans—completely accessible without an internet connection.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenEmergencyMode}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-sm shadow-xl shadow-red-600/30 ring-2 ring-red-400/50 hover:scale-105 active:scale-95 transition-all"
              >
                <AlertOctagon className="w-5 h-5 animate-pulse" />
                <span>OPEN EMERGENCY MODE</span>
              </button>

              <button
                onClick={() => onNavigate('checklist')}
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold border border-slate-700/80 transition-colors"
              >
                <CheckSquare className="w-4 h-4 text-emerald-400" />
                <span>Kit Progress ({kitPercentage}%)</span>
              </button>
            </div>
          </div>

          {/* Quick Stats & Badges Card */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 md:w-80 space-y-4 shrink-0 shadow-lg backdrop-blur-md">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span>Preparedness Overview</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            </h3>

            {/* Emergency Kit Metric */}
            <div>
              <div className="flex justify-between text-xs font-medium mb-1.5">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <CheckSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Emergency Go-Bag</span>
                </span>
                <span className="text-emerald-400 font-bold">{kitCompletedCount}/{kitTotalCount} items</span>
              </div>
              <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
                  style={{ width: `${kitPercentage}%` }}
                />
              </div>
            </div>

            {/* Safety Plan Metric */}
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-300 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-blue-400" />
                <span>Personal Safety Plan</span>
              </span>
              {isSafetyPlanFilled ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                  <CheckCircle2 className="w-3 h-3" /> Ready
                </span>
              ) : (
                <button
                  onClick={() => onNavigate('plan')}
                  className="text-[11px] font-bold text-amber-400 hover:underline"
                >
                  Create Plan →
                </button>
              )}
            </div>

            {/* Offline Guarantee */}
            <div className="pt-2 border-t border-slate-800 flex items-center gap-2 text-[11px] text-slate-400">
              <Smartphone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Offline Cache Verified. All 6 Disaster Guides ready.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Quick Numbers Strip */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">
          <div>
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-red-400" />
              <span>Important Emergency Numbers</span>
            </h2>
            <p className="text-xs text-slate-400">Tap any number to dial immediately (National & Local)</p>
          </div>
          <button
            onClick={() => onNavigate('contacts')}
            className="text-xs font-bold text-red-400 hover:text-red-300 flex items-center gap-1"
          >
            <span>View All Contacts</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {DEFAULT_EMERGENCY_CONTACTS.slice(0, 4).map((contact) => (
            <a
              key={contact.id}
              href={`tel:${contact.number}`}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-950/80 hover:bg-red-950/50 border border-slate-800 hover:border-red-500/40 transition-all group"
            >
              <div>
                <p className="text-[11px] text-slate-400 font-medium truncate max-w-[120px]">
                  {contact.title}
                </p>
                <p className="text-base font-extrabold text-white group-hover:text-red-400">
                  {contact.number}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-red-600/10 group-hover:bg-red-600 text-red-400 group-hover:text-white transition-colors">
                <PhoneCall className="w-4 h-4" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Disaster Categories Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-red-400" />
              <span>Disaster Safety Categories</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Comprehensive emergency guides with Before, During, After, and Do's & Don'ts
            </p>
          </div>
          <button
            onClick={() => onNavigate('disasters')}
            className="text-xs font-bold text-red-400 hover:text-red-300 flex items-center gap-1 hidden sm:flex"
          >
            <span>Explore All 6 Guides</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DISASTER_GUIDES.map((guide) => {
            const IconComponent = disasterIconMap[guide.iconName as keyof typeof disasterIconMap] || ShieldAlert;

            return (
              <div
                key={guide.id}
                onClick={() => onNavigate('disasters', guide.id)}
                className="group relative overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 hover:border-red-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-950/30 cursor-pointer flex flex-col justify-between"
              >
                {/* Thumbnail Image Banner */}
                <div className="relative h-36 w-full overflow-hidden bg-slate-950">
                  <img
                    src={guide.image}
                    alt={guide.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                  
                  <div className="absolute top-3 left-3 p-2 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/80 text-red-400">
                    <IconComponent className="w-5 h-5" />
                  </div>

                  <span className="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-950/80 border border-slate-700 text-slate-300 backdrop-blur-md">
                    100% Offline
                  </span>
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-red-400 transition-colors">
                      {guide.title}
                    </h3>
                    <p className="text-xs text-red-400 font-semibold mt-0.5">
                      {guide.tagline}
                    </p>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                      {guide.whatIsIt}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-300 group-hover:text-white">
                    <span>View Safety Steps</span>
                    <ArrowRight className="w-4 h-4 text-red-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* First Aid Launch Section */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <HeartPulse className="w-6 h-6 text-rose-500" />
              <h2 className="text-xl font-bold text-white">First Aid Emergency Instructions</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Step-by-step immediate treatment guides for burns, cuts, fractures, choking, and more.
            </p>
          </div>
          <button
            onClick={() => onNavigate('firstaid')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition-colors shrink-0"
          >
            <span>Open First Aid (9 Topics)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* First Aid Quick Cards Horizontal Scroll / Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 pt-2">
          {FIRST_AID_TOPICS.slice(0, 5).map((topic) => (
            <button
              key={topic.id}
              onClick={() => onNavigate('firstaid', topic.id)}
              className="p-3.5 rounded-xl bg-slate-950/80 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-500/40 text-left transition-all group"
            >
              <span className="text-xs font-bold text-slate-200 group-hover:text-rose-400 block truncate">
                {topic.title}
              </span>
              <p className="text-[11px] text-slate-400 line-clamp-1 mt-1">
                {topic.situation}
              </p>
              <div className="mt-2 text-[10px] font-semibold text-rose-400 flex items-center gap-1">
                <span>View Steps</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Safety Plan & Emergency Kit Action Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Kit Card */}
        <div
          onClick={() => onNavigate('checklist')}
          className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <CheckSquare className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              {kitPercentage}% Complete
            </span>
          </div>

          <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
            Disaster Go-Bag Checklist
          </h3>
          <p className="text-xs text-slate-400">
            Interactive packing checklist for water, flashlights, medicines, food, and important family documents.
          </p>

          <div className="pt-2 flex items-center text-xs font-bold text-emerald-400">
            <span>Manage Checklist ({kitCompletedCount}/{kitTotalCount} packed) →</span>
          </div>
        </div>

        {/* Safety Plan Card */}
        <div
          onClick={() => onNavigate('plan')}
          className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 transition-all cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <FileText className="w-6 h-6" />
            </div>
            <span
              className={`text-xs font-bold px-3 py-1 rounded-full ${
                isSafetyPlanFilled
                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
              }`}
            >
              {isSafetyPlanFilled ? 'Plan Saved' : 'Plan Needed'}
            </span>
          </div>

          <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
            My Household Safety Plan
          </h3>
          <p className="text-xs text-slate-400">
            Store emergency contact names, blood groups, meeting points, and medical notes securely on your device.
          </p>

          <div className="pt-2 flex items-center text-xs font-bold text-blue-400">
            <span>{isSafetyPlanFilled ? 'View / Edit Safety Plan →' : 'Create My Safety Plan →'}</span>
          </div>
        </div>

      </section>

    </div>
  );
};
