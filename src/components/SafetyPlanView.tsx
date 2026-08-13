import React, { useState } from 'react';
import {
  FileText,
  ShieldCheck,
  Save,
  CheckCircle2,
  Trash2,
  Printer,
  Copy,
  Lock,
  PhoneCall,
  User,
  MapPin,
  Heart,
  AlertCircle
} from 'lucide-react';
import { PersonalSafetyPlan } from '../types';

interface SafetyPlanViewProps {
  plan: PersonalSafetyPlan;
  onSavePlan: (plan: PersonalSafetyPlan) => void;
  onClearPlan: () => void;
}

export const SafetyPlanView: React.FC<SafetyPlanViewProps> = ({ plan, onSavePlan, onClearPlan }) => {
  const [formData, setFormData] = useState<PersonalSafetyPlan>(plan);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);
  const [copiedSuccess, setCopiedSuccess] = useState<boolean>(false);

  const handleChange = (field: keyof PersonalSafetyPlan, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSavePlan(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = () => {
    const text = `
MY DISASTER SAFETY PLAN
-----------------------
Name: ${formData.fullName || 'Not specified'}
Blood Group: ${formData.bloodGroup}
Contact 1: ${formData.contact1Name} (${formData.contact1Phone})
Contact 2: ${formData.contact2Name} (${formData.contact2Phone})
Home Location: ${formData.homeLocation}
Meeting Point: ${formData.meetingPoint}
Medical Info: ${formData.medicalInfo}
Special Instructions: ${formData.specialInstructions}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* Header & Privacy Banner */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <FileText className="w-6 h-6 text-blue-400" />
              <h1 className="text-2xl font-extrabold text-white">My Household Safety Plan</h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Store essential family emergency details for rapid access during crisis situations.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center gap-1.5"
            >
              <Copy className="w-4 h-4 text-slate-400" />
              <span>{copiedSuccess ? 'Copied!' : 'Copy Summary'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4 text-slate-400" />
              <span>Print Plan</span>
            </button>
          </div>
        </div>

        {/* Privacy & Zero Server Upload Banner */}
        <div className="p-4 rounded-2xl bg-blue-950/60 border border-blue-500/50 text-blue-200 flex items-start gap-3 shadow-md">
          <Lock className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm">
            <p className="font-bold text-blue-300 uppercase tracking-wider">
              🔒 100% On-Device Local Privacy
            </p>
            <p className="text-blue-100/90 leading-relaxed">
              Your personal safety plan is stored strictly inside your browser's local memory (LocalStorage). No personal data is transmitted or uploaded to any remote server or cloud database.
            </p>
          </div>
        </div>
      </div>

      {/* Safety Plan Form */}
      <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        
        {/* Save Status Notification */}
        {savedSuccess && (
          <div className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-500/60 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-bounce">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Safety plan saved successfully to local browser storage!</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Personal Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <User className="w-4 h-4 text-blue-400" />
              <span>Personal Details</span>
            </h3>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Full Name</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Blood Group</label>
              <select
                value={formData.bloodGroup}
                onChange={(e) => handleChange('bloodGroup', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-blue-500"
              >
                {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Medical Conditions / Allergies / Regular Meds</label>
              <textarea
                rows={3}
                value={formData.medicalInfo}
                onChange={(e) => handleChange('medicalInfo', e.target.value)}
                placeholder="e.g. Asthma (uses inhaler), Penicillin allergy, Diabetes insulin requirement..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-blue-500 resize-none"
              />
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <PhoneCall className="w-4 h-4 text-red-400" />
              <span>Family Emergency Contacts</span>
            </h3>

            {/* Contact 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Primary Contact Name</label>
                <input
                  type="text"
                  value={formData.contact1Name}
                  onChange={(e) => handleChange('contact1Name', e.target.value)}
                  placeholder="e.g. Priya Sharma (Spouse)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={formData.contact1Phone}
                  onChange={(e) => handleChange('contact1Phone', e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Contact 2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Secondary Contact Name</label>
                <input
                  type="text"
                  value={formData.contact2Name}
                  onChange={(e) => handleChange('contact2Name', e.target.value)}
                  placeholder="e.g. Uncle Ramesh"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={formData.contact2Phone}
                  onChange={(e) => handleChange('contact2Phone', e.target.value)}
                  placeholder="+91 91234 56789"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

          </div>

          {/* Location & Meeting Point */}
          <div className="space-y-4 md:col-span-2">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Evacuation & Meeting Point</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Home Address / Location Description</label>
                <textarea
                  rows={2}
                  value={formData.homeLocation}
                  onChange={(e) => handleChange('homeLocation', e.target.value)}
                  placeholder="e.g. House No. 42, Park Road, 2nd Floor, Near City Hospital, Sector 5..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Emergency Meeting Point Outside Home</label>
                <textarea
                  rows={2}
                  value={formData.meetingPoint}
                  onChange={(e) => handleChange('meetingPoint', e.target.value)}
                  placeholder="e.g. Central Community Park main gate, or Ward 12 Government School ground..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Special Household Instructions</label>
              <textarea
                rows={2}
                value={formData.specialInstructions}
                onChange={(e) => handleChange('specialInstructions', e.target.value)}
                placeholder="e.g. Main water shut-off valve is behind back door; family dog is in crate; Grandma requires wheelchair assistance..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-blue-500 resize-none"
              />
            </div>
          </div>

        </div>

        {/* Action Controls */}
        <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-400">
            {formData.lastUpdated ? `Last Saved: ${formData.lastUpdated}` : 'Not saved yet'}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Clear your safety plan data from this browser?')) {
                  onClearPlan();
                  setFormData({
                    fullName: '',
                    contact1Name: '',
                    contact1Phone: '',
                    contact2Name: '',
                    contact2Phone: '',
                    bloodGroup: 'O+',
                    medicalInfo: '',
                    homeLocation: '',
                    meetingPoint: '',
                    specialInstructions: ''
                  });
                }
              }}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-rose-400 text-xs font-semibold flex items-center gap-1.5"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear Plan</span>
            </button>

            <button
              type="submit"
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Safety Plan</span>
            </button>
          </div>
        </div>

      </form>

    </div>
  );
};
