export type ActiveTab = 'home' | 'disasters' | 'firstaid' | 'checklist' | 'plan' | 'contacts';

export type DisasterId = 'earthquake' | 'flood' | 'cyclone' | 'fire' | 'landslide' | 'tsunami';

export interface FireExtinguisherGuide {
  title: string; // e.g., PASS Technique
  steps: { step: string; instruction: string }[];
}

export interface DisasterGuide {
  id: DisasterId;
  title: string;
  tagline: string;
  iconName: string;
  image: string;
  whatIsIt: string;
  warningSigns?: string[];
  before: string[];
  during: string[];
  after: string[];
  dos: string[];
  donts: string[];
  emergencyChecklist: string[];
  evacuationGuidelines?: string[];
  waterSafety?: string[];
  smokeSafety?: string[];
  fireExtinguisherUsage?: FireExtinguisherGuide;
  safeLocations?: string[];
}

export interface FirstAidTopic {
  id: string;
  title: string;
  iconName: string;
  situation: string;
  immediateSteps: string[];
  thingsToAvoid: string[];
  whenToSeekHelp: string[];
  quickTip?: string;
}

export interface KitItem {
  id: string;
  label: string;
  category: 'Essential' | 'Medical' | 'Tools & Light' | 'Food & Water' | 'Documents & Cash' | 'Sanitation & Clothing' | 'Custom';
  completed: boolean;
  notes?: string;
}

export interface PersonalSafetyPlan {
  fullName: string;
  contact1Name: string;
  contact1Phone: string;
  contact2Name: string;
  contact2Phone: string;
  bloodGroup: string;
  medicalInfo: string;
  homeLocation: string;
  meetingPoint: string;
  specialInstructions: string;
  lastUpdated?: string;
}

export interface EmergencyContact {
  id: string;
  title: string;
  number: string;
  category: 'National Emergency' | 'Medical & Police' | 'Disaster & Helpline' | 'Helpline Services' | 'Personal';
  description: string;
  isCustom?: boolean;
}

export interface SearchResult {
  id: string;
  type: 'disaster' | 'firstaid' | 'contact' | 'checklist';
  title: string;
  subtitle: string;
  targetTab: ActiveTab;
  targetId?: string;
  snippet: string;
}
