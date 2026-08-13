import React, { useState, useEffect, useMemo } from 'react';
import { Search, X, Shield, HeartPulse, Phone, CheckSquare, ArrowRight } from 'lucide-react';
import { DISASTER_GUIDES } from '../data/disasterData';
import { FIRST_AID_TOPICS } from '../data/firstAidData';
import { DEFAULT_EMERGENCY_CONTACTS } from '../data/emergencyContactsData';
import { ActiveTab, SearchResult } from '../types';

interface SearchBarModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: ActiveTab, targetId?: string) => void;
}

export const SearchBarModal: React.FC<SearchBarModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState<string>('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const searchResults: SearchResult[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const results: SearchResult[] = [];

    // Search Disasters
    DISASTER_GUIDES.forEach((guide) => {
      if (
        guide.title.toLowerCase().includes(q) ||
        guide.whatIsIt.toLowerCase().includes(q) ||
        guide.before.some((item) => item.toLowerCase().includes(q)) ||
        guide.during.some((item) => item.toLowerCase().includes(q)) ||
        guide.after.some((item) => item.toLowerCase().includes(q)) ||
        guide.dos.some((item) => item.toLowerCase().includes(q)) ||
        guide.donts.some((item) => item.toLowerCase().includes(q))
      ) {
        results.push({
          id: `disaster-${guide.id}`,
          type: 'disaster',
          title: guide.title,
          subtitle: guide.tagline,
          targetTab: 'disasters',
          targetId: guide.id,
          snippet: guide.whatIsIt.slice(0, 100) + '...'
        });
      }
    });

    // Search First Aid
    FIRST_AID_TOPICS.forEach((topic) => {
      if (
        topic.title.toLowerCase().includes(q) ||
        topic.situation.toLowerCase().includes(q) ||
        topic.immediateSteps.some((step) => step.toLowerCase().includes(q)) ||
        topic.thingsToAvoid.some((avoid) => avoid.toLowerCase().includes(q))
      ) {
        results.push({
          id: `fa-${topic.id}`,
          type: 'firstaid',
          title: topic.title,
          subtitle: 'First Aid Emergency Guide',
          targetTab: 'firstaid',
          targetId: topic.id,
          snippet: topic.situation.slice(0, 100) + '...'
        });
      }
    });

    // Search Contacts
    DEFAULT_EMERGENCY_CONTACTS.forEach((contact) => {
      if (
        contact.title.toLowerCase().includes(q) ||
        contact.number.includes(q) ||
        contact.description.toLowerCase().includes(q)
      ) {
        results.push({
          id: `contact-${contact.id}`,
          type: 'contact',
          title: `${contact.title} (${contact.number})`,
          subtitle: contact.category,
          targetTab: 'contacts',
          targetId: contact.id,
          snippet: contact.description
        });
      }
    });

    return results;
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        
        {/* Search Input Bar */}
        <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-red-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search offline (e.g. earthquake, burns, bleeding, 112, fire)..."
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-sm sm:text-base focus:outline-none"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-slate-400 hover:text-slate-200 text-xs px-2 py-1 bg-slate-800 rounded"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Quick Suggestions or Results */}
        <div className="p-4 overflow-y-auto space-y-3">
          {!query.trim() && (
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Quick Search Terms
              </p>
              <div className="flex flex-wrap gap-2">
                {['Earthquake', 'Flood', 'Fire', 'Burns', 'Bleeding', 'Choking', 'Snake bite', '112', 'Checklist'].map(
                  (term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700"
                    >
                      {term}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {query.trim() && searchResults.length === 0 && (
            <div className="text-center py-8 text-slate-400">
              <p className="text-sm">No offline guide matches "{query}"</p>
              <p className="text-xs text-slate-500 mt-1">
                Try searching for earthquake, flood, burns, bleeding, or emergency contact.
              </p>
            </div>
          )}

          {searchResults.map((result) => {
            const Icon =
              result.type === 'disaster'
                ? Shield
                : result.type === 'firstaid'
                ? HeartPulse
                : result.type === 'contact'
                ? Phone
                : CheckSquare;

            return (
              <button
                key={result.id}
                onClick={() => {
                  onNavigate(result.targetTab, result.targetId);
                  onClose();
                }}
                className="w-full text-left p-3.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-all group flex items-start gap-3.5"
              >
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-700 text-red-400 group-hover:scale-105 transition-transform shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-slate-100 group-hover:text-red-400 transition-colors">
                      {result.title}
                    </h4>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-900 text-slate-400 font-medium capitalize">
                      {result.type}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{result.subtitle}</p>
                  <p className="text-xs text-slate-400/90 mt-1 line-clamp-2">{result.snippet}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-red-400 shrink-0 self-center" />
              </button>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-slate-950/90 border-t border-slate-800 text-[11px] text-slate-400 text-center">
          ⚡ All search indexing operates 100% offline using client-side data
        </div>
      </div>
    </div>
  );
};
