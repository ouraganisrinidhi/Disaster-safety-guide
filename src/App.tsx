import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { OfflineIndicator } from './components/OfflineIndicator';
import { SearchBarModal } from './components/SearchBarModal';
import { HomeDashboard } from './components/HomeDashboard';
import { DisasterGuideView } from './components/DisasterGuideView';
import { FirstAidView } from './components/FirstAidView';
import { KitChecklistView } from './components/KitChecklistView';
import { SafetyPlanView } from './components/SafetyPlanView';
import { EmergencyContactsView } from './components/EmergencyContactsView';
import { EmergencyModeModal } from './components/EmergencyModeModal';
import { PWAInstallBanner } from './components/PWAInstallBanner';

import { ActiveTab, KitItem, PersonalSafetyPlan, EmergencyContact } from './types';
import {
  loadKitItems,
  saveKitItems,
  resetKitItems,
  loadSafetyPlan,
  saveSafetyPlan,
  clearSafetyPlan,
  loadCustomContacts,
  saveCustomContacts,
  loadThemePreference,
  saveThemePreference
} from './utils/storage';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [targetDisasterId, setTargetDisasterId] = useState<string>('earthquake');
  const [targetFirstAidId, setTargetFirstAidId] = useState<string>('cuts_wounds');

  const [isEmergencyModeOpen, setIsEmergencyModeOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(loadThemePreference());

  // LocalStorage state
  const [kitItems, setKitItems] = useState<KitItem[]>(loadKitItems());
  const [safetyPlan, setSafetyPlan] = useState<PersonalSafetyPlan>(loadSafetyPlan());
  const [customContacts, setCustomContacts] = useState<EmergencyContact[]>(loadCustomContacts());

  // PWA install trigger state
  const [canInstallPWA, setCanInstallPWA] = useState<boolean>(false);

  useEffect(() => {
    // Apply theme class to document body
    if (theme === 'light') {
      document.documentElement.classList.remove('dark');
      document.body.className = 'bg-slate-100 text-slate-900 antialiased min-h-screen';
    } else {
      document.documentElement.classList.add('dark');
      document.body.className = 'bg-slate-950 text-slate-100 antialiased min-h-screen';
    }
    saveThemePreference(theme);
  }, [theme]);

  // Sync kit item toggle
  const handleToggleKitItem = (id: string) => {
    const updated = kitItems.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setKitItems(updated);
    saveKitItems(updated);
  };

  const handleAddKitItem = (label: string, category: KitItem['category']) => {
    const newItem: KitItem = {
      id: `custom-kit-${Date.now()}`,
      label,
      category,
      completed: false
    };
    const updated = [newItem, ...kitItems];
    setKitItems(updated);
    saveKitItems(updated);
  };

  const handleDeleteKitItem = (id: string) => {
    const updated = kitItems.filter((i) => i.id !== id);
    setKitItems(updated);
    saveKitItems(updated);
  };

  const handleResetKitItems = () => {
    const reset = resetKitItems();
    setKitItems(reset);
  };

  // Sync safety plan
  const handleSaveSafetyPlan = (newPlan: PersonalSafetyPlan) => {
    setSafetyPlan(newPlan);
    saveSafetyPlan(newPlan);
  };

  const handleClearSafetyPlan = () => {
    clearSafetyPlan();
    setSafetyPlan({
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
  };

  // Sync custom contacts
  const handleAddCustomContact = (contact: EmergencyContact) => {
    const updated = [contact, ...customContacts];
    setCustomContacts(updated);
    saveCustomContacts(updated);
  };

  const handleDeleteCustomContact = (id: string) => {
    const updated = customContacts.filter((c) => c.id !== id);
    setCustomContacts(updated);
    saveCustomContacts(updated);
  };

  const handleNavigate = (tab: ActiveTab, targetId?: string) => {
    setActiveTab(tab);
    if (tab === 'disasters' && targetId) {
      setTargetDisasterId(targetId);
    }
    if (tab === 'firstaid' && targetId) {
      setTargetFirstAidId(targetId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const kitCompletedCount = kitItems.filter((i) => i.completed).length;
  const isSafetyPlanFilled = Boolean(safetyPlan.fullName || safetyPlan.contact1Phone);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-red-500 selection:text-white">
      
      {/* Network Connectivity Toast Alert */}
      <OfflineIndicator />

      {/* Top Header */}
      <Header
        onOpenEmergencyMode={() => setIsEmergencyModeOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        canInstallPWA={canInstallPWA}
        onInstallPWA={() => {
          // Trigger PWA install
        }}
      />

      {/* Main View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-12">
        {activeTab === 'home' && (
          <HomeDashboard
            onNavigate={handleNavigate}
            onOpenEmergencyMode={() => setIsEmergencyModeOpen(true)}
            kitCompletedCount={kitCompletedCount}
            kitTotalCount={kitItems.length}
            isSafetyPlanFilled={isSafetyPlanFilled}
          />
        )}

        {activeTab === 'disasters' && (
          <DisasterGuideView
            initialDisasterId={targetDisasterId}
            onNavigateTab={(tab) => setActiveTab(tab as ActiveTab)}
          />
        )}

        {activeTab === 'firstaid' && (
          <FirstAidView initialTopicId={targetFirstAidId} />
        )}

        {activeTab === 'checklist' && (
          <KitChecklistView
            items={kitItems}
            onToggleItem={handleToggleKitItem}
            onAddItem={handleAddKitItem}
            onDeleteItem={handleDeleteKitItem}
            onResetItems={handleResetKitItems}
          />
        )}

        {activeTab === 'plan' && (
          <SafetyPlanView
            plan={safetyPlan}
            onSavePlan={handleSaveSafetyPlan}
            onClearPlan={handleClearSafetyPlan}
          />
        )}

        {activeTab === 'contacts' && (
          <EmergencyContactsView
            customContacts={customContacts}
            onAddCustomContact={handleAddCustomContact}
            onDeleteCustomContact={handleDeleteCustomContact}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onChangeTab={(tab) => handleNavigate(tab)}
        onOpenEmergencyMode={() => setIsEmergencyModeOpen(true)}
        kitProgress={kitItems.length > 0 ? Math.round((kitCompletedCount / kitItems.length) * 100) : 0}
      />

      {/* Search Modal */}
      <SearchBarModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Emergency Crisis Mode Fullscreen View */}
      <EmergencyModeModal
        isOpen={isEmergencyModeOpen}
        onClose={() => setIsEmergencyModeOpen(false)}
        safetyPlan={safetyPlan}
      />

      {/* PWA Install Banner Prompt */}
      <PWAInstallBanner />

    </div>
  );
}
