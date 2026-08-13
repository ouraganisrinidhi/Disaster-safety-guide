import React, { useState } from 'react';
import {
  PhoneCall,
  Search,
  Plus,
  ShieldCheck,
  AlertCircle,
  User,
  Trash2,
  Info,
  ExternalLink
} from 'lucide-react';
import { DEFAULT_EMERGENCY_CONTACTS } from '../data/emergencyContactsData';
import { EmergencyContact } from '../types';

interface EmergencyContactsViewProps {
  customContacts: EmergencyContact[];
  onAddCustomContact: (contact: EmergencyContact) => void;
  onDeleteCustomContact: (id: string) => void;
}

export const EmergencyContactsView: React.FC<EmergencyContactsViewProps> = ({
  customContacts,
  onAddCustomContact,
  onDeleteCustomContact
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [title, setTitle] = useState<string>('');
  const [number, setNumber] = useState<string>('');
  const [description, setDescription] = useState<string>('');

  const allContacts = [...customContacts, ...DEFAULT_EMERGENCY_CONTACTS];

  const filteredContacts = allContacts.filter((c) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      c.title.toLowerCase().includes(q) ||
      c.number.includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q)
    );
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !number.trim()) return;

    onAddCustomContact({
      id: `custom-${Date.now()}`,
      title: title.trim(),
      number: number.trim(),
      category: 'Personal',
      description: description.trim() || 'Custom personal emergency contact',
      isCustom: true
    });

    setTitle('');
    setNumber('');
    setDescription('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* Header & Regional Warning Notice */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <PhoneCall className="w-6 h-6 text-red-500" />
              <h1 className="text-2xl font-extrabold text-white">Emergency Numbers & Helplines</h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Clickable tap-to-call emergency lines. Available 100% offline without network data.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-600/30 transition-all self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Personal Contact</span>
          </button>
        </div>

        {/* Regional Variation Notice Banner */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 flex items-start gap-3 shadow-md">
          <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm">
            <p className="font-bold text-amber-300 uppercase tracking-wider">
              Regional Verification Notice
            </p>
            <p className="text-slate-300 leading-relaxed">
              Standard emergency numbers (112, 100, 101, 108) apply across India. Please verify local municipal, ward officer, and district hospital emergency numbers for your specific city or rural region when possible.
            </p>
          </div>
        </div>
      </div>

      {/* Offline Filter Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Filter numbers (e.g. 112, police, ambulance, fire, disaster)..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:border-red-500/50"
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

      {/* Contacts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredContacts.map((contact) => (
          <div
            key={contact.id}
            className={`p-5 rounded-2xl border transition-all flex flex-col justify-between space-y-4 ${
              contact.isCustom
                ? 'bg-slate-900 border-blue-500/40 hover:border-blue-500'
                : 'bg-slate-900 border-slate-800 hover:border-red-500/50'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                    contact.category === 'National Emergency'
                      ? 'bg-red-500/20 text-red-300 border-red-500/30'
                      : contact.category === 'Personal'
                      ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                      : 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}
                >
                  {contact.category}
                </span>

                {contact.isCustom && (
                  <button
                    onClick={() => onDeleteCustomContact(contact.id)}
                    className="p-1 text-slate-500 hover:text-rose-400 transition-colors"
                    title="Delete personal contact"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <h3 className="text-base font-bold text-white">{contact.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                {contact.description}
              </p>
            </div>

            {/* Tap To Call Button */}
            <a
              href={`tel:${contact.number.replace(/\s+/g, '')}`}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 group transition-all"
            >
              <PhoneCall className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>Call {contact.number}</span>
            </a>
          </div>
        ))}
      </div>

      {/* Add Custom Contact Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white">Add Personal Emergency Contact</h3>
            
            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Contact Name / Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Dr. Verma (Family Doctor), Ward Officer..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-red-500"
                  autoFocus
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-red-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Description / Notes</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Nearby clinic doctor available 24/7"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-red-500"
                />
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
                  className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold"
                >
                  Save Contact
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
