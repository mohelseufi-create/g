export enum UserRole {
  RESIDENT = 'RESIDENT',
  MANAGER = 'MANAGER', // Compound Manager
  ADMIN = 'ADMIN'
}

export enum TicketStatus {
  OPEN = 'Open',
  IN_PROGRESS = 'In Progress',
  RESOLVED = 'Resolved',
  ESCALATED = 'Escalated',
  PENDING_APPROVAL = 'Pending Approval'
}

export enum TicketPriority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical',
  EMERGENCY = 'Emergency'
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: string;
  status: TicketStatus;
  priority: TicketPriority;
  dateCreated: string;
  aiAnalysis?: string;
  vendor?: string;
  location?: string;
  coordinates?: { x: number; y: number }; // For map
  feedbackScore?: number;
  feedbackComment?: string;
  managerNotes?: string;
  images?: string[];
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isTranslated?: boolean; // UI simulation for Arabic-English translation
}

export interface Visitor {
  id: string;
  name: string;
  status: 'Approved' | 'Pending' | 'Checked-In';
  date: string;
  accessCode: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  image: string;
}

export interface Amenity {
    id: string;
    name: string;
    type: 'GYM' | 'POOL' | 'RESTAURANT' | 'KIDS_AREA' | 'COWORK';
    status: 'QUIET' | 'MODERATE' | 'BUSY';
    occupancy: number; // percentage
    openHours: string;
    image: string;
}

export interface MapZone {
  id: string;
  name: string;
  type: 'Residential' | 'Facility' | 'Green' | 'Utility';
  status: 'Normal' | 'Warning' | 'Critical';
  coordinates: { x: number; y: number }; // Percentage for simple 2D map
  activeTickets: number;
  temperature: number;
  density?: 'QUIET' | 'MODERATE' | 'BUSY';
}

export interface EmergencyType {
  id: string;
  label: string;
  iconName: string; // mapped in UI
  color: string;
  instruction: string;
}

export interface Camera {
    id: string;
    location: string;
    status: 'ONLINE' | 'OFFLINE';
    feedUrl: string;
    isEmergency?: boolean;
}

export type ViewState = 'DASHBOARD' | 'G-ASSIST' | 'SERVICES' | 'COMMUNITY' | 'ADMIN' | 'ADMIN_TICKETS' | 'DIGITAL_TWIN' | 'EMERGENCY' | 'MANAGER_DASHBOARD' | 'MARKETPLACE';