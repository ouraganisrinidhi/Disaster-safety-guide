import { EmergencyContact } from '../types';

export const DEFAULT_EMERGENCY_CONTACTS: EmergencyContact[] = [
  {
    id: 'e112',
    title: 'National Emergency Number',
    number: '112',
    category: 'National Emergency',
    description: 'Single unified emergency helpline for police, fire, ambulance, and disaster response across India.'
  },
  {
    id: 'e100',
    title: 'Police Department',
    number: '100',
    category: 'Medical & Police',
    description: 'Immediate police assistance, crime reporting, public safety, and traffic emergency.'
  },
  {
    id: 'e101',
    title: 'Fire Brigade Service',
    number: '101',
    category: 'Medical & Police',
    description: 'Fire emergency, building rescue, chemical leaks, and hazard suppression.'
  },
  {
    id: 'e108',
    title: 'Ambulance & Medical Response',
    number: '108',
    category: 'Medical & Police',
    description: 'Emergency medical services, trauma transport, paramedic dispatch, and critical care ambulance.'
  },
  {
    id: 'e1078',
    title: 'Disaster Management (NDRF / SDMA)',
    number: '1078',
    category: 'Disaster & Helpline',
    description: 'National Disaster Response Force control room for flood, cyclone, earthquake rescue operations.'
  },
  {
    id: 'e1091',
    title: 'Women Emergency Helpline',
    number: '1091',
    category: 'Helpline Services',
    description: '24/7 dedicated helpline for women in distress, safety emergencies, and protection.'
  },
  {
    id: 'e1098',
    title: 'Childline Emergency Service',
    number: '1098',
    category: 'Helpline Services',
    description: 'National 24-hour toll-free emergency phone service for children in need of care and protection.'
  },
  {
    id: 'e14567',
    title: 'Elder Line (Senior Citizen)',
    number: '14567',
    category: 'Helpline Services',
    description: 'Toll-free helpline for senior citizens needing emergency shelter, guidance, or assistance.'
  },
  {
    id: 'e1800116117',
    title: 'Poison Information Center',
    number: '1800-116-117',
    category: 'Disaster & Helpline',
    description: 'National poison advice for accidental chemical, snake bite, or toxic substance ingestion.'
  }
];
