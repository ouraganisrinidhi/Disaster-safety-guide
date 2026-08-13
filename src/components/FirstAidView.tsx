import React, { useState, useEffect } from 'react';
import {
  HeartPulse,
  AlertTriangle,
  Search,
  CheckCircle2,
  XCircle,
  Stethoscope,
  ChevronDown,
  ChevronUp,
  ShieldAlert,
  Lightbulb
} from 'lucide-react';
import { FIRST_AID_TOPICS, FIRST_AID_DISCLAIMER } from '../data/firstAidData';

interface FirstAidViewProps {
  initialTopicId?: string;
}

export const FirstAidView: React.FC<FirstAidViewProps> = ({ initialTopicId }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedId, setExpandedId] = useState<string>(initialTopicId || 'cuts_wounds');

  useEffect(() => {
    if (initialTopicId) {
      setExpandedId(initialTopicId);
    }
  }, [initialTopicId]);

  const filteredTopics = FIRST_AID_TOPICS.filter((topic) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      topic.title.toLowerCase().includes(q) ||
      topic.situation.toLowerCase().includes(q) ||
      topic.immediateSteps.some((s) => s.toLowerCase().includes(q)) ||
      topic.thingsToAvoid.some((a) => a.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* Header & Mandatory Disclaimer Banner */}
      <div className="space-y-4">
        <div>
          <div className="flex items-center gap-2">
            <HeartPulse className="w-6 h-6 text-rose-500" />
            <h1 className="text-2xl font-extrabold text-white">First Aid Emergency Instructions</h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Simple, offline-accessible step-by-step guidance for basic trauma & medical situations
          </p>
        </div>

        {/* Mandatory Warning Banner */}
        <div className="p-4 rounded-2xl bg-amber-950/60 border border-amber-500/60 text-amber-200 flex items-start gap-3 shadow-lg">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-300">
              Medical Disclaimer
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-amber-100 font-medium">
              {FIRST_AID_DISCLAIMER}
            </p>
          </div>
        </div>
      </div>

      {/* Offline Filter Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Filter first aid topics (e.g. burns, cuts, fractures, choking, snake)..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:border-rose-500/50"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-white px-2 py-0.5 bg-slate-800 rounded"
          >
            Clear
          </button>
        )}
      </div>

      {/* Topic Cards List */}
      <div className="space-y-4">
        {filteredTopics.length === 0 && (
          <div className="text-center py-12 bg-slate-900 rounded-2xl border border-slate-800 text-slate-400">
            <HeartPulse className="w-8 h-8 text-slate-600 mx-auto mb-2" />
            <p className="text-sm font-semibold">No first aid topic matching "{searchQuery}"</p>
            <p className="text-xs text-slate-500 mt-1">Try searching cuts, burns, bleeding, choking or fainting</p>
          </div>
        )}

        {filteredTopics.map((topic) => {
          const isExpanded = expandedId === topic.id;

          return (
            <div
              key={topic.id}
              className={`rounded-2xl border transition-all overflow-hidden ${
                isExpanded
                  ? 'bg-slate-900 border-rose-500/50 shadow-xl'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Card Header Accordion Trigger */}
              <button
                onClick={() => setExpandedId(isExpanded ? '' : topic.id)}
                className="w-full p-4 text-left flex items-center justify-between gap-4 hover:bg-slate-800/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 shrink-0">
                    <HeartPulse className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{topic.title}</h3>
                    <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{topic.situation}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 hidden sm:inline">
                    {isExpanded ? 'Hide Steps' : 'View Instructions'}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-rose-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </div>
              </button>

              {/* Card Expanded Content */}
              {isExpanded && (
                <div className="p-5 border-t border-slate-800 space-y-6 bg-slate-950/60 animate-fade-in">
                  
                  {/* Situation / Symptoms */}
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      1. Situation & Symptoms
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {topic.situation}
                    </p>
                  </div>

                  {/* Immediate Steps */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>2. Immediate First Aid Steps</span>
                    </h4>
                    <div className="space-y-2">
                      {topic.immediateSteps.map((step, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-100"
                        >
                          <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Things to Avoid */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4" />
                      <span>3. Things to Avoid (DO NOT DO)</span>
                    </h4>
                    <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/30 space-y-2">
                      {topic.thingsToAvoid.map((avoid, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-rose-200">
                          <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                          <span>{avoid}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* When Professional Medical Help is Required */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                      <Stethoscope className="w-4 h-4" />
                      <span>4. When Professional Medical Help is Required</span>
                    </h4>
                    <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/30 space-y-2">
                      {topic.whenToSeekHelp.map((help, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-amber-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                          <span>{help}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Tip */}
                  {topic.quickTip && (
                    <div className="p-3.5 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-indigo-200 text-xs flex items-center gap-2.5">
                      <Lightbulb className="w-4 h-4 text-indigo-400 shrink-0" />
                      <span><strong>Medical Tip:</strong> {topic.quickTip}</span>
                    </div>
                  )}

                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
