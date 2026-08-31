export type CategoryCode = 'BG' | 'BF' | 'MG' | 'MF' | 'CG' | 'CF' | 'JG' | 'JF';

export interface CategoryOption {
  code: CategoryCode;
  label: string;
}

export const CATEGORY_OPTIONS: CategoryOption[] = [
  { code: 'BG', label: 'Benjamin Garçon (BG)' },
  { code: 'BF', label: 'Benjamine Fille (BF)' },
  { code: 'MG', label: 'Minime Garçon (MG)' },
  { code: 'MF', label: 'Minime Fille (MF)' },
  { code: 'CG', label: 'Cadet Garçon (CG)' },
  { code: 'CF', label: 'Cadette Fille (CF)' },
  { code: 'JG', label: 'Junior Garçon (JG)' },
  { code: 'JF', label: 'Juniore Fille (JF)' },
];

export type TransportType = 'bus' | 'minibus' | 'sur_place' | 'rdv_site' | 'covoiturage';

export interface ASEvent {
  id: string;
  title: string;
  sport: string;
  eventType: 'mercredi_rencontre' | 'entrainement' | 'stage' | 'evenement_special';
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  location: string;
  transportType: TransportType;
  maxSeats: number;
  responsibleTeacher: string;
  description: string;
  pickupLocations: string[];
  isCancelled?: boolean;
  isArchived?: boolean;
  categoriesAllowed?: CategoryCode[];
}

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused' | 'pending';

export interface Registration {
  id: string;
  eventId: string;
  studentLastName: string;
  studentFirstName: string;
  studentClass: string;
  category: CategoryCode;
  pickupLocation: string;
  emergencyPhone: string;
  parentConsent: boolean;
  registeredAt: string;
  status: 'registered' | 'waitlist' | 'cancelled';
  attendanceStatus?: AttendanceStatus;
  attendanceNote?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'urgent' | 'resultat' | 'meteo' | 'info' | 'entrainement';
  priority: 'high' | 'normal' | 'low';
  date: string;
  author: string;
  pinned: boolean;
}

export interface CompetitionResult {
  id: string;
  title: string;
  sport: string;
  date: string;
  level: 'district' | 'departemental' | 'academique' | 'national' | 'amicale';
  rank: string;
  summary: string;
  participants: string[];
  podium?: { rank: 1 | 2 | 3; name: string }[];
}

export interface ASDocument {
  id: string;
  title: string;
  description: string;
  category: 'inscription' | 'sante' | 'reglement' | 'autorisation';
  fileType: 'pdf' | 'doc';
  updatedAt: string;
  contentTemplate?: string;
}

export interface ASConfig {
  schoolName: string;
  asName: string;
  unssDistrict: string;
  adminCode: string;
  teachers: string[];
}

export interface StudentStatsSummary {
  fullName: string;
  studentClass: string;
  category: CategoryCode;
  totalRegistered: number;
  totalPresent: number;
  totalAbsent: number;
  presenceRate: number;
  sportsPracticed: string[];
}
