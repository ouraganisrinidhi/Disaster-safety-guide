import { KitItem, PersonalSafetyPlan, EmergencyContact } from '../types';
import { DEFAULT_KIT_ITEMS } from '../data/kitChecklistData';
import { DEFAULT_EMERGENCY_CONTACTS } from '../data/emergencyContactsData';

const KIT_STORAGE_KEY = 'dsg_kit_checklist_v1';
const PLAN_STORAGE_KEY = 'dsg_safety_plan_v1';
const CONTACTS_STORAGE_KEY = 'dsg_custom_contacts_v1';
const THEME_STORAGE_KEY = 'dsg_theme_mode_v1';

// --- Emergency Kit Checklist Helpers ---
export function loadKitItems(): KitItem[] {
  try {
    const data = localStorage.getItem(KIT_STORAGE_KEY);
    if (!data) return DEFAULT_KIT_ITEMS;
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_KIT_ITEMS;
  } catch (err) {
    console.error('Failed to load kit items from localStorage:', err);
    return DEFAULT_KIT_ITEMS;
  }
}

export function saveKitItems(items: KitItem[]): void {
  try {
    localStorage.setItem(KIT_STORAGE_KEY, JSON.stringify(items));
  } catch (err) {
    console.error('Failed to save kit items to localStorage:', err);
  }
}

export function resetKitItems(): KitItem[] {
  try {
    localStorage.removeItem(KIT_STORAGE_KEY);
  } catch (err) {
    console.error('Failed to reset kit items:', err);
  }
  return DEFAULT_KIT_ITEMS;
}

// --- Personal Safety Plan Helpers ---
export const EMPTY_SAFETY_PLAN: PersonalSafetyPlan = {
  fullName: '',
  contact1Name: '',
  contact1Phone: '',
  contact2Name: '',
  contact2Phone: '',
  bloodGroup: 'O+',
  medicalInfo: '',
  homeLocation: '',
  meetingPoint: '',
  specialInstructions: '',
  lastUpdated: undefined
};

export function loadSafetyPlan(): PersonalSafetyPlan {
  try {
    const data = localStorage.getItem(PLAN_STORAGE_KEY);
    if (!data) return EMPTY_SAFETY_PLAN;
    return JSON.parse(data);
  } catch (err) {
    console.error('Failed to load safety plan from localStorage:', err);
    return EMPTY_SAFETY_PLAN;
  }
}

export function saveSafetyPlan(plan: PersonalSafetyPlan): void {
  try {
    const updatedPlan = {
      ...plan,
      lastUpdated: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(updatedPlan));
  } catch (err) {
    console.error('Failed to save safety plan to localStorage:', err);
  }
}

export function clearSafetyPlan(): void {
  try {
    localStorage.removeItem(PLAN_STORAGE_KEY);
  } catch (err) {
    console.error('Failed to clear safety plan:', err);
  }
}

// --- Custom Emergency Contacts Helpers ---
export function loadCustomContacts(): EmergencyContact[] {
  try {
    const data = localStorage.getItem(CONTACTS_STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (err) {
    console.error('Failed to load custom contacts:', err);
    return [];
  }
}

export function saveCustomContacts(contacts: EmergencyContact[]): void {
  try {
    localStorage.setItem(CONTACTS_STORAGE_KEY, JSON.stringify(contacts));
  } catch (err) {
    console.error('Failed to save custom contacts:', err);
  }
}

// --- Theme Preference Helpers ---
export function loadThemePreference(): 'dark' | 'light' {
  try {
    const theme = localStorage.getItem(THEME_STORAGE_KEY);
    if (theme === 'light' || theme === 'dark') return theme;
  } catch (err) {
    console.error('Failed to load theme:', err);
  }
  return 'dark'; // Default dark mode for high readability & emergency battery savings
}

export function saveThemePreference(theme: 'dark' | 'light'): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (err) {
    console.error('Failed to save theme:', err);
  }
}
