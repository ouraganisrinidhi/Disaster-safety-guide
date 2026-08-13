import React, { useState, useEffect } from 'react';
import {
  AlertOctagon,
  X,
  PhoneCall,
  HeartPulse,
  Volume2,
  VolumeX,
  Sun,
  ShieldAlert,
  FileText,
  CheckSquare,
  ArrowRight,
  Flame,
  Activity,
  Droplet,
  ShieldCheck
} from 'lucide-react';
import { DEFAULT_EMERGENCY_CONTACTS } from '../data/emergencyContactsData';
import { FIRST_AID_TOPICS } from '../data/firstAidData';
import { PersonalSafetyPlan } from '../types';
import { playEmergencySiren, stopEmergencySound } from '../utils/audioTools';

interface EmergencyModeModalProps {
  isOpen: boolean;
  onClose: () => void;
  safetyPlan: PersonalSafetyPlan;
}

export const EmergencyModeModal: React.FC<EmergencyModeModalProps> = ({
  isOpen,
  onClose,
  safetyPlan
}) => {
  const [isPlayingSiren, setIsPlayingSiren] = useState<boolean>(false);
  const [isPlayingWhistle, setIsPlayingWhistle] = useState<boolean>(false);
  const [isScreenFlashOn, setIsScreenFlashOn] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'rules' | 'calls' | 'firstaid' | 'plan'>('rules');

  useEffect(() => {
    return () => {
      stopEmergencySound();
    };
  }, []);

  const handleToggleSiren = () => {
    if (isPlayingSiren) {
      stopEmergencySound();
      setIsPlayingSiren(false);
    } else {
      stopEmergencySound();
      setIsPlayingWhistle(false);
      const ok = playEmergencySiren('siren');
      if (ok) setIsPlayingSiren(true);
    }
  };

  const handleToggleWhistle = () => {
    if (isPlayingWhistle) {
      stopEmergencySound();
      setIsPlayingWhistle(false);
    } else {
      stopEmergencySound();
      setIsPlayingSiren(false);
      const ok = playEmergencySiren('whistle');
      if (ok) setIsPlayingWhistle(true);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-50 overflow-y-auto ${
        isScreenFlashOn ? 'bg-white text-black animate-pulse' : 'bg-slate-950 text-white'
      }`}
    >
      <div className="min-h-screen p-4 sm:p-6 max-w-4xl mx-auto space-y-6">
        
        {/* Top Emergency Header */}
        <div className="flex items-center justify-between border-b-2 border-red-600 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-red-600 text-white animate-bounce shadow-xl">
              <AlertOctagon className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-wider text-red-500 uppercase">
                EMERGENCY CRISIS MODE
              </h1>
              <p className="text-xs sm:text-sm font-bold text-slate-300">
                Large-button high-contrast view for immediate survival guidance
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              stopEmergencySound();
              setIsPlayingSiren(false);
              setIsPlayingWhistle(false);
              onClose();
            }}
            className="p-3 rounded-2xl bg-slate-900 border-2 border-slate-700 text-white hover:bg-red-600 font-bold transition-all flex items-center gap-1"
          >
            <X className="w-6 h-6" />
            <span className="hidden sm:inline text-xs">EXIT</span>
          </button>
        </div>

        {/* Audio Siren & SOS Signal Tool Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-red-950/80 border-2 border-red-600 shadow-xl">
          {/* Siren Button */}
          <button
            onClick={handleToggleSiren}
            className={`py-3.5 px-4 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 border-2 transition-all ${
              isPlayingSiren
                ? 'bg-red-600 text-white border-white animate-pulse'
                : 'bg-slate-900 text-red-400 border-red-500 hover:bg-red-950'
            }`}
          >
            {isPlayingSiren ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            <span>{isPlayingSiren ? 'STOP LOUD SIREN' : 'SOUND EMERGENCY SIREN'}</span>
          </button>

          {/* Whistle Button */}
          <button
            onClick={handleToggleWhistle}
            className={`py-3.5 px-4 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 border-2 transition-all ${
              isPlayingWhistle
                ? 'bg-amber-500 text-black border-white animate-pulse'
                : 'bg-slate-900 text-amber-400 border-amber-500 hover:bg-amber-950'
            }`}
          >
            {isPlayingWhistle ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            <span>{isPlayingWhistle ? 'STOP WHISTLE' : 'SOUND RESCUE WHISTLE'}</span>
          </button>

          {/* Screen Flashlight */}
          <button
            onClick={() => setIsScreenFlashOn(!isScreenFlashOn)}
            className={`py-3.5 px-4 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 border-2 transition-all ${
              isScreenFlashOn
                ? 'bg-white text-black border-red-600 font-extrabold'
                : 'bg-slate-900 text-slate-200 border-slate-700 hover:bg-slate-800'
            }`}
          >
            <Sun className="w-5 h-5 text-amber-400" />
            <span>{isScreenFlashOn ? 'TURN OFF SCREEN FLASH' : 'TOGGLE SCREEN LIGHT'}</span>
          </button>
        </div>

        {/* Big Navigation Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <button
            onClick={() => setActiveTab('rules')}
            className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-black border-2 transition-all ${
              activeTab === 'rules'
                ? 'bg-red-600 text-white border-white'
                : 'bg-slate-900 text-slate-300 border-slate-800'
            }`}
          >
            1. SAFETY RULES
          </button>

          <button
            onClick={() => setActiveTab('calls')}
            className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-black border-2 transition-all ${
              activeTab === 'calls'
                ? 'bg-red-600 text-white border-white'
                : 'bg-slate-900 text-slate-300 border-slate-800'
            }`}
          >
            2. SPEED DIAL
          </button>

          <button
            onClick={() => setActiveTab('firstaid')}
            className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-black border-2 transition-all ${
              activeTab === 'firstaid'
                ? 'bg-red-600 text-white border-white'
                : 'bg-slate-900 text-slate-300 border-slate-800'
            }`}
          >
            3. FIRST AID
          </button>

          <button
            onClick={() => setActiveTab('plan')}
            className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-black border-2 transition-all ${
              activeTab === 'plan'
                ? 'bg-red-600 text-white border-white'
                : 'bg-slate-900 text-slate-300 border-slate-800'
            }`}
          >
            4. MY PLAN
          </button>
        </div>

        {/* Main Content Area */}
        <div className="space-y-6">
          
          {/* SAFETY RULES TAB */}
          {activeTab === 'rules' && (
            <div className="space-y-4">
              
              {/* Earthquake Drop Cover Hold */}
              <div className="p-5 rounded-2xl bg-slate-900 border-2 border-red-500 space-y-2">
                <h3 className="text-lg font-black text-red-400 uppercase flex items-center gap-2">
                  <Activity className="w-6 h-6" />
                  <span>EARTHQUAKE: DROP, COVER, HOLD ON</span>
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm font-bold text-slate-200">
                  <li>• DROP down onto hands and knees.</li>
                  <li>• COVER head and neck under a heavy table or desk.</li>
                  <li>• HOLD ON to your shelter until shaking stops completely.</li>
                </ul>
              </div>

              {/* Fire Safety */}
              <div className="p-5 rounded-2xl bg-slate-900 border-2 border-rose-500 space-y-2">
                <h3 className="text-lg font-black text-rose-400 uppercase flex items-center gap-2">
                  <Flame className="w-6 h-6" />
                  <span>FIRE: CRAWL LOW UNDER SMOKE</span>
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm font-bold text-slate-200">
                  <li>• Crawl on hands & knees under smoke layer.</li>
                  <li>• Test doors with back of hand before opening.</li>
                  <li>• Clothes on fire? STOP, DROP, and ROLL immediately.</li>
                  <li>• Once outside, NEVER go back inside.</li>
                </ul>
              </div>

              {/* Flood Safety */}
              <div className="p-5 rounded-2xl bg-slate-900 border-2 border-blue-500 space-y-2">
                <h3 className="text-lg font-black text-blue-400 uppercase flex items-center gap-2">
                  <Droplet className="w-6 h-6" />
                  <span>FLOOD: MOVE TO HIGH GROUND</span>
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm font-bold text-slate-200">
                  <li>• Move to upper floors or high ground immediately.</li>
                  <li>• NEVER walk or drive through moving water.</li>
                  <li>• Disconnect main electricity supply if safe.</li>
                </ul>
              </div>

            </div>
          )}

          {/* SPEED DIAL TAB */}
          {activeTab === 'calls' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-300 uppercase">Immediate One-Tap Emergency Calling</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DEFAULT_EMERGENCY_CONTACTS.map((contact) => (
                  <a
                    key={contact.id}
                    href={`tel:${contact.number}`}
                    className="p-5 rounded-2xl bg-red-950/80 hover:bg-red-900 border-2 border-red-500 flex items-center justify-between text-white font-extrabold text-lg transition-all group"
                  >
                    <div>
                      <p className="text-xs text-red-300 font-bold uppercase">{contact.title}</p>
                      <p className="text-2xl font-black">{contact.number}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-red-600 text-white group-hover:scale-110 transition-transform">
                      <PhoneCall className="w-6 h-6" />
                    </div>
                  </a>
                ))}

                {safetyPlan.contact1Phone && (
                  <a
                    href={`tel:${safetyPlan.contact1Phone}`}
                    className="p-5 rounded-2xl bg-blue-950/80 border-2 border-blue-500 flex items-center justify-between text-white font-extrabold text-lg"
                  >
                    <div>
                      <p className="text-xs text-blue-300 font-bold uppercase">Family Contact 1: {safetyPlan.contact1Name}</p>
                      <p className="text-xl font-black">{safetyPlan.contact1Phone}</p>
                    </div>
                    <PhoneCall className="w-6 h-6 text-blue-400" />
                  </a>
                )}
              </div>
            </div>
          )}

          {/* FIRST AID TAB */}
          {activeTab === 'firstaid' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FIRST_AID_TOPICS.slice(0, 6).map((topic) => (
                  <div key={topic.id} className="p-4 rounded-2xl bg-slate-900 border-2 border-slate-700 space-y-2">
                    <h4 className="text-base font-black text-rose-400 flex items-center gap-2">
                      <HeartPulse className="w-5 h-5" />
                      <span>{topic.title}</span>
                    </h4>
                    <ul className="space-y-1 text-xs font-semibold text-slate-200">
                      {topic.immediateSteps.slice(0, 3).map((step, idx) => (
                        <li key={idx}>• {step}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MY PLAN TAB */}
          {activeTab === 'plan' && (
            <div className="p-6 rounded-2xl bg-slate-900 border-2 border-slate-700 space-y-4">
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <FileText className="w-6 h-6 text-blue-400" />
                <span>Household Plan Emergency Card</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400 font-bold block text-[11px]">NAME</span>
                  <span className="text-white font-extrabold text-base">{safetyPlan.fullName || 'Not specified'}</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400 font-bold block text-[11px]">BLOOD GROUP</span>
                  <span className="text-red-400 font-extrabold text-base">{safetyPlan.bloodGroup}</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 sm:col-span-2">
                  <span className="text-slate-400 font-bold block text-[11px]">EVACUATION MEETING POINT</span>
                  <span className="text-emerald-300 font-bold">{safetyPlan.meetingPoint || 'Not specified'}</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 sm:col-span-2">
                  <span className="text-slate-400 font-bold block text-[11px]">MEDICAL & ALLERGIES</span>
                  <span className="text-amber-300 font-bold">{safetyPlan.medicalInfo || 'None specified'}</span>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
