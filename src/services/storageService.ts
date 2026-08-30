import {
  ASEvent,
  Registration,
  Announcement,
  CompetitionResult,
  ASDocument,
  ASConfig,
  StudentStatsSummary,
  AttendanceStatus,
} from '../types';

const STORAGE_KEYS = {
  EVENTS: 'as_app_events_v1',
  REGISTRATIONS: 'as_app_registrations_v1',
  ANNOUNCEMENTS: 'as_app_announcements_v1',
  RESULTS: 'as_app_results_v1',
  DOCUMENTS: 'as_app_documents_v1',
  CONFIG: 'as_app_config_v1',
};

// Initial Config
const DEFAULT_CONFIG: ASConfig = {
  schoolName: 'Collège & Lycée Jean Moulin',
  asName: 'Association Sportive Moulin-EPS',
  unssDistrict: 'District UNSS Métropole',
  adminCode: 'EPS2025',
  teachers: ['Mme Dupont', 'M. Martin', 'M. Bernard', 'Mme Leroy'],
};

// Initial Demo Data
const INITIAL_EVENTS: ASEvent[] = [
  {
    id: 'evt-1',
    title: 'Championnat District Futsal Collège',
    sport: 'Futsal',
    eventType: 'mercredi_rencontre',
    date: getFutureDate(2), // 2 days from today
    startTime: '13:15',
    endTime: '17:00',
    location: 'Gymnase de la Canardières - Lyon',
    transportType: 'bus',
    maxSeats: 20,
    responsibleTeacher: 'M. Martin',
    description: 'Phase de qualification district pour les catégories Minimes Garçons et Benjamins. Maillot AS fourni sur place.',
    pickupLocations: ['Portail Principal du Collège (13h15)', 'Parking du Gymnase (13h40)'],
    categoriesAllowed: ['BG', 'MG'],
    isCancelled: false,
    isArchived: false,
  },
  {
    id: 'evt-2',
    title: 'Rencontre Amicale Badminton Duo & Simple',
    sport: 'Badminton',
    eventType: 'mercredi_rencontre',
    date: getFutureDate(5), // 5 days from today
    startTime: '13:30',
    endTime: '16:30',
    location: 'Gymnase du Lycée Jean Moulin',
    transportType: 'sur_place',
    maxSeats: 32,
    responsibleTeacher: 'Mme Dupont',
    description: 'Tournoi amical ouvert à toutes les catégories (Benjamins à Juniors). Raquettes et volants fournis par l\'AS. Prévoir une gourde et de vraies baskets de salle.',
    pickupLocations: ['Directement au Gymnase du Lycée'],
    categoriesAllowed: ['BG', 'BF', 'MG', 'MF', 'CG', 'CF'],
    isCancelled: false,
    isArchived: false,
  },
  {
    id: 'evt-3',
    title: 'Cross Académique UNSS - Qualificatif France',
    sport: 'Athlétisme / Cross',
    eventType: 'mercredi_rencontre',
    date: getFutureDate(9),
    startTime: '11:45',
    endTime: '17:30',
    location: 'Parc Départemental Parilly',
    transportType: 'bus',
    maxSeats: 45,
    responsibleTeacher: 'M. Bernard',
    description: 'Grand Cross académique. Pique-nique à prévoir. Départ impératif du bus à 11h45 devant le collège après la récréation.',
    pickupLocations: ['Portail Principal (11h45)'],
    categoriesAllowed: ['BG', 'BF', 'MG', 'MF', 'CG', 'CF', 'JG', 'JF'],
    isCancelled: false,
    isArchived: false,
  },
  {
    id: 'evt-4',
    title: 'Entraînement Escalade & Bloc Hebdomadaire',
    sport: 'Escalade',
    eventType: 'entrainement',
    date: getFutureDate(1),
    startTime: '12:45',
    endTime: '14:15',
    location: 'Salle d\'Escalade Mur Pasteur',
    transportType: 'sur_place',
    maxSeats: 15,
    responsibleTeacher: 'Mme Leroy',
    description: 'Séance technique assurage et ouvertures de voies. Matériel (chaussons, baudriers) prêté.',
    pickupLocations: ['Rendez-vous devant la salle à 12h40'],
    categoriesAllowed: ['BG', 'BF', 'MG', 'MF'],
    isCancelled: false,
    isArchived: false,
  },
  {
    id: 'evt-5',
    title: 'Stage de Formation Jeunes Officiels & Arbitres',
    sport: 'Handball & Basket',
    eventType: 'stage',
    date: getPastDate(7),
    startTime: '13:30',
    endTime: '16:30',
    location: 'Gymnase Central',
    transportType: 'sur_place',
    maxSeats: 25,
    responsibleTeacher: 'M. Martin',
    description: 'Formation arbitrage théorique et pratique. Validation de la certification District.',
    pickupLocations: ['Gymnase Central'],
    categoriesAllowed: ['MG', 'MF', 'CG', 'CF'],
    isCancelled: false,
    isArchived: true,
  }
];

const INITIAL_REGISTRATIONS: Registration[] = [
  {
    id: 'reg-1',
    eventId: 'evt-1',
    studentLastName: 'Lefebvre',
    studentFirstName: 'Lucas',
    studentClass: '4ème B',
    category: 'MG',
    pickupLocation: 'Portail Principal du Collège (13h15)',
    emergencyPhone: '06 12 34 56 78',
    parentConsent: true,
    registeredAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    status: 'registered',
    attendanceStatus: 'present',
  },
  {
    id: 'reg-2',
    eventId: 'evt-1',
    studentLastName: 'Benali',
    studentFirstName: 'Sami',
    studentClass: '3ème A',
    category: 'MG',
    pickupLocation: 'Portail Principal du Collège (13h15)',
    emergencyPhone: '06 98 76 54 32',
    parentConsent: true,
    registeredAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    status: 'registered',
    attendanceStatus: 'present',
  },
  {
    id: 'reg-3',
    eventId: 'evt-1',
    studentLastName: 'Dubois',
    studentFirstName: 'Enzo',
    studentClass: '5ème C',
    category: 'BG',
    pickupLocation: 'Parking du Gymnase (13h40)',
    emergencyPhone: '07 11 22 33 44',
    parentConsent: true,
    registeredAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    status: 'registered',
    attendanceStatus: 'late',
    attendanceNote: 'Arrivé à 13h50 direct au gymnase',
  },
  {
    id: 'reg-4',
    eventId: 'evt-1',
    studentLastName: 'Moreau',
    studentFirstName: 'Théo',
    studentClass: '4ème B',
    category: 'MG',
    pickupLocation: 'Portail Principal du Collège (13h15)',
    emergencyPhone: '06 55 44 33 22',
    parentConsent: true,
    registeredAt: new Date(Date.now() - 40000000).toISOString(),
    status: 'registered',
    attendanceStatus: 'absent',
    attendanceNote: 'Malade - prévenu par SMS',
  },
  {
    id: 'reg-5',
    eventId: 'evt-2',
    studentLastName: 'Rousseau',
    studentFirstName: 'Emma',
    studentClass: '3ème C',
    category: 'MF',
    pickupLocation: 'Directement au Gymnase du Lycée',
    emergencyPhone: '06 77 88 99 00',
    parentConsent: true,
    registeredAt: new Date(Date.now() - 50000000).toISOString(),
    status: 'registered',
    attendanceStatus: 'pending',
  },
  {
    id: 'reg-6',
    eventId: 'evt-2',
    studentLastName: 'Garnier',
    studentFirstName: 'Léa',
    studentClass: '6ème A',
    category: 'BF',
    pickupLocation: 'Directement au Gymnase du Lycée',
    emergencyPhone: '06 44 33 22 11',
    parentConsent: true,
    registeredAt: new Date(Date.now() - 30000000).toISOString(),
    status: 'registered',
    attendanceStatus: 'pending',
  },
];

const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: '🚨 ATTENTION - Modification Horaires Bus Mercredi Futsal',
    content: 'En raison de travaux sur le secteur du gymnase, le bus partira à 13h15 tapantes devant le portail principal. Soyez présents à 13h05 pour l\'émargement.',
    category: 'urgent',
    priority: 'high',
    date: getPastDate(0),
    author: 'M. Martin (EPS)',
    pinned: true,
  },
  {
    id: 'ann-2',
    title: '🏆 Résultats d\'exception au Cross District UNSS !',
    content: 'Félicitations à l\'équipe Minimes Filles qui termine à la 1ère place du classement général ! Qualifiées pour les championnats académiques du mois prochain.',
    category: 'resultat',
    priority: 'normal',
    date: getPastDate(3),
    author: 'Mme Dupont (EPS)',
    pinned: false,
  },
  {
    id: 'ann-3',
    title: '☀️ Entraînement de Raids Multi-sports & VTT',
    content: 'Pensez à faire vérifier vos casques et VTT avant la rencontre du mercredi 18. Certificat et gourde obligatoire.',
    category: 'info',
    priority: 'normal',
    date: getPastDate(5),
    author: 'M. Bernard (EPS)',
    pinned: false,
  },
];

const INITIAL_RESULTS: CompetitionResult[] = [
  {
    id: 'res-1',
    title: 'Championnat District Handball Minimes Garçons',
    sport: 'Handball',
    date: getPastDate(12),
    level: 'district',
    rank: '1ère Place 🏆 (Champion District)',
    summary: 'Matchs intenses contre 5 collèges voisins. Victoire 14-11 en finale contre le Collège Victor Hugo !',
    participants: ['Lucas Lefebvre', 'Sami Benali', 'Enzo Dubois', 'Théo Moreau', 'Nathan Petit', 'Hugo Laurent'],
    podium: [
      { rank: 1, name: 'AS Collège Jean Moulin (Lyon)' },
      { rank: 2, name: 'AS Collège Victor Hugo' },
      { rank: 3, name: 'AS Collège Lamartine' },
    ],
  },
  {
    id: 'res-2',
    title: 'Cross Départemental UNSS 2025',
    sport: 'Athlétisme',
    date: getPastDate(25),
    level: 'departemental',
    rank: 'Médaille de Bronze par équipe 🥉',
    summary: 'Belle performance d\'ensemble sous une pluie battante au Parc Parilly. Mention spéciale à Emma Rousseau (4ème en individuel).',
    participants: ['Emma Rousseau', 'Léa Garnier', 'Clara Vincent', 'Mathilde Bonnet'],
    podium: [
      { rank: 1, name: 'Collège Bellecombe' },
      { rank: 2, name: 'Lycée Ampère' },
      { rank: 3, name: 'AS Collège Jean Moulin' },
    ],
  },
];

const INITIAL_DOCUMENTS: ASDocument[] = [
  {
    id: 'doc-1',
    title: 'Fiche d\'Adhésion & Inscription AS 2024-2025',
    description: 'Document officiel à compléter par les parents et l\'élève pour valider la licence UNSS.',
    category: 'inscription',
    fileType: 'pdf',
    updatedAt: '2024-09-01',
    contentTemplate: 'FORMULAIRE OFFICIEL D\'INSCRIPTION A L\'ASSOCIATION SPORTIVE\n...'
  },
  {
    id: 'doc-2',
    title: 'Autorisation Parentale de Droit à l\'Image & Transport',
    description: 'Autorisation légale pour les déplacements en bus, minibus, et la diffusion des photos de compétitions.',
    category: 'autorisation',
    fileType: 'pdf',
    updatedAt: '2024-09-01',
  },
  {
    id: 'doc-3',
    title: 'Questionnaire de Santé UNSS & Fiche Urgence',
    description: 'Questionnaire médical confidentiel remplaçant le certificat médical si réponse négative.',
    category: 'sante',
    fileType: 'pdf',
    updatedAt: '2024-09-01',
  },
  {
    id: 'doc-4',
    title: 'Charte & Règlement Intérieur de l\'AS',
    description: 'Engagements de l\'élève licencié (assiduité, fair-play, respect du matériel et tenue sport).',
    category: 'reglement',
    fileType: 'pdf',
    updatedAt: '2024-09-01',
  },
];

// Helper functions for dates
function getFutureDate(daysAhead: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().split('T')[0];
}

function getPastDate(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split('T')[0];
}

// Storage Manager Service
export const storageService = {
  // Initialize storage with demo data if empty
  init: (): void => {
    if (!localStorage.getItem(STORAGE_KEYS.EVENTS)) {
      localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(INITIAL_EVENTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.REGISTRATIONS)) {
      localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(INITIAL_REGISTRATIONS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS)) {
      localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(INITIAL_ANNOUNCEMENTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.RESULTS)) {
      localStorage.setItem(STORAGE_KEYS.RESULTS, JSON.stringify(INITIAL_RESULTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.DOCUMENTS)) {
      localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(INITIAL_DOCUMENTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.CONFIG)) {
      localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(DEFAULT_CONFIG));
    }
  },

  resetToDemoData: (): void => {
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(INITIAL_EVENTS));
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(INITIAL_REGISTRATIONS));
    localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(INITIAL_ANNOUNCEMENTS));
    localStorage.setItem(STORAGE_KEYS.RESULTS, JSON.stringify(INITIAL_RESULTS));
    localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(INITIAL_DOCUMENTS));
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(DEFAULT_CONFIG));
  },

  // Configuration
  getConfig: (): ASConfig => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CONFIG);
      return data ? JSON.parse(data) : DEFAULT_CONFIG;
    } catch {
      return DEFAULT_CONFIG;
    }
  },

  saveConfig: (config: ASConfig): void => {
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(config));
  },

  // Events CRUD
  getEvents: (): ASEvent[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.EVENTS);
      return data ? JSON.parse(data) : INITIAL_EVENTS;
    } catch {
      return INITIAL_EVENTS;
    }
  },

  getEventById: (id: string): ASEvent | undefined => {
    return storageService.getEvents().find((e) => e.id === id);
  },

  saveEvent: (event: ASEvent): ASEvent => {
    const events = storageService.getEvents();
    const index = events.findIndex((e) => e.id === event.id);
    if (index >= 0) {
      events[index] = event;
    } else {
      events.push(event);
    }
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
    return event;
  },

  deleteEvent: (id: string): void => {
    const events = storageService.getEvents().filter((e) => e.id !== id);
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
    // Also remove associated registrations
    const registrations = storageService.getRegistrations().filter((r) => r.eventId !== id);
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(registrations));
  },

  // Registrations CRUD
  getRegistrations: (): Registration[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.REGISTRATIONS);
      return data ? JSON.parse(data) : INITIAL_REGISTRATIONS;
    } catch {
      return INITIAL_REGISTRATIONS;
    }
  },

  getRegistrationsByEvent: (eventId: string): Registration[] => {
    return storageService.getRegistrations().filter((r) => r.eventId === eventId && r.status !== 'cancelled');
  },

  saveRegistration: (registration: Omit<Registration, 'id' | 'registeredAt' | 'status'> & { id?: string }): { success: boolean; registration?: Registration; message: string } => {
    const event = storageService.getEventById(registration.eventId);
    if (!event) {
      return { success: false, message: 'Événement introuvable.' };
    }

    const currentRegistrations = storageService.getRegistrationsByEvent(registration.eventId);

    // Check if duplicate student for this event
    const existing = currentRegistrations.find(
      (r) =>
        r.studentFirstName.trim().toLowerCase() === registration.studentFirstName.trim().toLowerCase() &&
        r.studentLastName.trim().toLowerCase() === registration.studentLastName.trim().toLowerCase()
    );

    if (existing && !registration.id) {
      return { success: false, message: `${registration.studentFirstName} ${registration.studentLastName} est déjà inscrit(e) à cet événement !` };
    }

    const allRegistrations = storageService.getRegistrations();

    if (registration.id) {
      // Update
      const index = allRegistrations.findIndex((r) => r.id === registration.id);
      if (index >= 0) {
        allRegistrations[index] = {
          ...allRegistrations[index],
          ...registration,
        };
        localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(allRegistrations));
        return { success: true, registration: allRegistrations[index], message: 'Inscription mise à jour avec succès.' };
      }
    }

    // Check capacity quota
    const isWaitlist = currentRegistrations.length >= event.maxSeats;
    const newReg: Registration = {
      ...registration,
      id: 'reg-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      registeredAt: new Date().toISOString(),
      status: isWaitlist ? 'waitlist' : 'registered',
      attendanceStatus: 'pending',
    };

    allRegistrations.push(newReg);
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(allRegistrations));

    if (isWaitlist) {
      return {
        success: true,
        registration: newReg,
        message: `La jauge principale (${event.maxSeats} places) est atteinte. Vous êtes placé(e) en Liste d'Attente.`,
      };
    }

    return {
      success: true,
      registration: newReg,
      message: `Inscription validée avec succès pour ${newReg.studentFirstName} ${newReg.studentLastName} !`,
    };
  },

  updateAttendanceStatus: (registrationId: string, attendanceStatus: AttendanceStatus, attendanceNote?: string): void => {
    const all = storageService.getRegistrations();
    const index = all.findIndex((r) => r.id === registrationId);
    if (index >= 0) {
      all[index].attendanceStatus = attendanceStatus;
      if (attendanceNote !== undefined) {
        all[index].attendanceNote = attendanceNote;
      }
      localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(all));
    }
  },

  deleteRegistration: (id: string): void => {
    const all = storageService.getRegistrations().filter((r) => r.id !== id);
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(all));
  },

  // Announcements CRUD
  getAnnouncements: (): Announcement[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS);
      return data ? JSON.parse(data) : INITIAL_ANNOUNCEMENTS;
    } catch {
      return INITIAL_ANNOUNCEMENTS;
    }
  },

  saveAnnouncement: (announcement: Announcement): Announcement => {
    const announcements = storageService.getAnnouncements();
    const index = announcements.findIndex((a) => a.id === announcement.id);
    if (index >= 0) {
      announcements[index] = announcement;
    } else {
      announcements.unshift(announcement);
    }
    localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(announcements));
    return announcement;
  },

  deleteAnnouncement: (id: string): void => {
    const announcements = storageService.getAnnouncements().filter((a) => a.id !== id);
    localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(announcements));
  },

  // Results CRUD
  getResults: (): CompetitionResult[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.RESULTS);
      return data ? JSON.parse(data) : INITIAL_RESULTS;
    } catch {
      return INITIAL_RESULTS;
    }
  },

  saveResult: (result: CompetitionResult): CompetitionResult => {
    const results = storageService.getResults();
    const index = results.findIndex((r) => r.id === result.id);
    if (index >= 0) {
      results[index] = result;
    } else {
      results.unshift(result);
    }
    localStorage.setItem(STORAGE_KEYS.RESULTS, JSON.stringify(results));
    return result;
  },

  deleteResult: (id: string): void => {
    const results = storageService.getResults().filter((r) => r.id !== id);
    localStorage.setItem(STORAGE_KEYS.RESULTS, JSON.stringify(results));
  },

  // Documents CRUD
  getDocuments: (): ASDocument[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.DOCUMENTS);
      return data ? JSON.parse(data) : INITIAL_DOCUMENTS;
    } catch {
      return INITIAL_DOCUMENTS;
    }
  },

  // Statistics calculation per student for annual AS report
  getStudentStats: (): StudentStatsSummary[] => {
    const registrations = storageService.getRegistrations();
    const events = storageService.getEvents();
    const eventMap = new Map<string, ASEvent>(events.map((e) => [e.id, e]));

    const map = new Map<string, {
      fullName: string;
      studentClass: string;
      category: any;
      totalRegistered: number;
      totalPresent: number;
      totalAbsent: number;
      sports: Set<string>;
    }>();

    registrations.forEach((r) => {
      const key = `${r.studentLastName.trim().toUpperCase()} ${r.studentFirstName.trim()}`;
      if (!map.has(key)) {
        map.set(key, {
          fullName: `${r.studentFirstName} ${r.studentLastName.toUpperCase()}`,
          studentClass: r.studentClass,
          category: r.category,
          totalRegistered: 0,
          totalPresent: 0,
          totalAbsent: 0,
          sports: new Set<string>(),
        });
      }

      const item = map.get(key)!;
      item.totalRegistered += 1;
      if (r.attendanceStatus === 'present' || r.attendanceStatus === 'late') {
        item.totalPresent += 1;
      } else if (r.attendanceStatus === 'absent') {
        item.totalAbsent += 1;
      }

      const evt = eventMap.get(r.eventId);
      if (evt && evt.sport) {
        item.sports.add(evt.sport);
      }
    });

    return Array.from(map.values()).map((val) => ({
      fullName: val.fullName,
      studentClass: val.studentClass,
      category: val.category,
      totalRegistered: val.totalRegistered,
      totalPresent: val.totalPresent,
      totalAbsent: val.totalAbsent,
      presenceRate: val.totalRegistered > 0 ? Math.round((val.totalPresent / val.totalRegistered) * 100) : 0,
      sportsPracticed: Array.from(val.sports),
    })).sort((a, b) => b.totalPresent - a.totalPresent);
  },
};

// Auto initialize on load
storageService.init();
