import { Ticket, TicketPriority, TicketStatus, Visitor, Event, MapZone, EmergencyType, Amenity, Camera } from './types';

export const APP_NAME = "G-Development Smart Living";

export const MOCK_TICKETS: Ticket[] = [
  {
    id: 'TK-1024',
    title: 'AC Malfunction in Master Bedroom',
    description: 'The central AC unit is making a loud rattling noise and not cooling efficiently.',
    category: 'HVAC',
    status: TicketStatus.IN_PROGRESS,
    priority: TicketPriority.HIGH,
    dateCreated: '2023-10-24',
    vendor: 'CoolAir Egypt',
    aiAnalysis: 'Likely compressor failure. High priority due to temperature forecast.',
    location: 'Villa A-102',
    coordinates: { x: 20, y: 30 },
    feedbackScore: 3
  },
  {
    id: 'TK-1025',
    title: 'Garden Sprinkler Leak',
    description: 'Water is pooling near the entrance pathway.',
    category: 'Landscaping',
    status: TicketStatus.OPEN,
    priority: TicketPriority.MEDIUM,
    dateCreated: '2023-10-25',
    vendor: 'GreenLife Scapes',
    location: 'Cluster B Garden',
    coordinates: { x: 70, y: 25 },
    feedbackScore: 0
  },
  {
    id: 'TK-1022',
    title: 'Intercom Connectivity Issue',
    description: 'Cannot see video feed from the main gate.',
    category: 'Security Systems',
    status: TicketStatus.RESOLVED,
    priority: TicketPriority.LOW,
    dateCreated: '2023-10-20',
    vendor: 'G-Tech Security',
    location: 'Villa A-102',
    coordinates: { x: 20, y: 30 },
    feedbackScore: 5
  },
  {
    id: 'TK-1029',
    title: 'Pool Pump Failure',
    description: 'Main clubhouse pool pump stopped working.',
    category: 'Facility',
    status: TicketStatus.ESCALATED,
    priority: TicketPriority.CRITICAL,
    dateCreated: '2023-10-26',
    vendor: 'AquaFix',
    location: 'Clubhouse Main',
    coordinates: { x: 50, y: 50 },
    feedbackScore: 0
  }
];

export const MOCK_VISITORS: Visitor[] = [
  { id: 'V-001', name: 'Ahmed Hassan', status: 'Approved', date: 'Today, 14:00', accessCode: '8829' },
  { id: 'V-002', name: 'Delivery: Amazon', status: 'Checked-In', date: 'Today, 10:30', accessCode: '1102' },
  { id: 'V-003', name: 'Sarah El-Sayed', status: 'Pending', date: 'Tomorrow, 19:00', accessCode: '---' },
];

export const MOCK_EVENTS: Event[] = [
  { id: 'E-01', title: 'Summer Sunset Gala', date: 'Oct 28, 7:00 PM', location: 'Clubhouse Terrace', image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=800&q=80' },
  { id: 'E-02', title: 'Yoga by the Nile', date: 'Oct 29, 8:00 AM', location: 'Riverside Garden', image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=800&q=80' },
];

export const MOCK_AMENITIES: Amenity[] = [
    { id: 'A-01', name: 'Main Clubhouse Gym', type: 'GYM', status: 'BUSY', occupancy: 85, openHours: '06:00 - 23:00', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80' },
    { id: 'A-02', name: 'Infinity Pool', type: 'POOL', status: 'MODERATE', occupancy: 45, openHours: '08:00 - 20:00', image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80' },
    { id: 'A-03', name: 'The Terrace Cafe', type: 'RESTAURANT', status: 'QUIET', occupancy: 15, openHours: '09:00 - 23:00', image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80' },
];

export const MOCK_CAMERAS: Camera[] = [
    { id: 'CAM-01', location: 'Main Gate (North)', status: 'ONLINE', feedUrl: 'https://images.unsplash.com/photo-1580920461931-fcb03ab7d9b1?auto=format&fit=crop&w=800&q=80', isEmergency: true },
    { id: 'CAM-02', location: 'Clubhouse Entrance', status: 'ONLINE', feedUrl: 'https://images.unsplash.com/photo-1587560699334-cc4da63c2409?auto=format&fit=crop&w=800&q=80', isEmergency: false },
    { id: 'CAM-03', location: 'Perimeter Zone B', status: 'ONLINE', feedUrl: 'https://images.unsplash.com/photo-1494515855673-b8a1c26bd198?auto=format&fit=crop&w=800&q=80', isEmergency: true },
];

export const MAP_ZONES: MapZone[] = [
    { id: 'Z1', name: 'Villa Cluster A', type: 'Residential', status: 'Normal', coordinates: { x: 20, y: 30 }, activeTickets: 2, temperature: 24, density: 'QUIET' },
    { id: 'Z2', name: 'Villa Cluster B', type: 'Residential', status: 'Warning', coordinates: { x: 70, y: 25 }, activeTickets: 5, temperature: 25, density: 'QUIET' },
    { id: 'Z3', name: 'Central Clubhouse', type: 'Facility', status: 'Critical', coordinates: { x: 50, y: 50 }, activeTickets: 1, temperature: 23, density: 'BUSY' },
    { id: 'Z4', name: 'East Gate', type: 'Utility', status: 'Normal', coordinates: { x: 90, y: 50 }, activeTickets: 0, temperature: 26, density: 'MODERATE' },
    { id: 'Z5', name: 'Riverside Park', type: 'Green', status: 'Normal', coordinates: { x: 40, y: 80 }, activeTickets: 1, temperature: 22, density: 'MODERATE' },
];

export const EMERGENCY_TYPES: EmergencyType[] = [
    { id: 'FIRE', label: 'Fire', iconName: 'Flame', color: 'bg-red-600', instruction: 'Evacuate immediately. Do not use elevators.' },
    { id: 'MEDICAL', label: 'Medical', iconName: 'HeartPulse', color: 'bg-blue-600', instruction: 'Prepare access for ambulance. Keep patient still.' },
    { id: 'SECURITY', label: 'Security', iconName: 'ShieldAlert', color: 'bg-orange-600', instruction: 'Lock all doors. Stay away from windows.' },
    { id: 'WATER', label: 'Severe Leak', iconName: 'Droplets', color: 'bg-cyan-600', instruction: 'Turn off main water valve if safe.' },
];

export const ENERGY_DATA = [
  { name: 'Mon', kwh: 24 },
  { name: 'Tue', kwh: 28 },
  { name: 'Wed', kwh: 22 },
  { name: 'Thu', kwh: 30 },
  { name: 'Fri', kwh: 35 },
  { name: 'Sat', kwh: 38 },
  { name: 'Sun', kwh: 32 },
];

export const SATISFACTION_DATA = [
  { name: 'Jan', score: 85 },
  { name: 'Feb', score: 88 },
  { name: 'Mar', score: 87 },
  { name: 'Apr', score: 92 },
  { name: 'May', score: 90 },
  { name: 'Jun', score: 95 },
];