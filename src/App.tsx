import { useEffect, useState } from 'react';
import { ASEvent, Registration, Announcement, CompetitionResult, ASDocument, ASConfig } from './types';
import { storageService } from './services/storageService';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';

// Public components
import { NewsFeed } from './components/public/NewsFeed';
import { CalendarView } from './components/public/CalendarView';
import { RegistrationModule } from './components/public/RegistrationModule';
import { DocumentsView } from './components/public/DocumentsView';
import { ResultsView } from './components/public/ResultsView';

// Admin components
import { AdminLoginModal } from './components/admin/AdminLoginModal';
import { EventManager } from './components/admin/EventManager';
import { AttendanceSheet } from './components/admin/AttendanceSheet';
import { StatisticsView } from './components/admin/StatisticsView';
import { ContentManager } from './components/admin/ContentManager';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('news');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isAdminLoginModalOpen, setIsAdminLoginModalOpen] = useState(false);

  // Data states
  const [events, setEvents] = useState<ASEvent[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [results, setResults] = useState<CompetitionResult[]>([]);
  const [documents, setDocuments] = useState<ASDocument[]>([]);
  const [config, setConfig] = useState<ASConfig>(storageService.getConfig());

  // Registration modal state
  const [selectedEventForRegister, setSelectedEventForRegister] = useState<ASEvent | null>(null);

  const loadData = () => {
    setEvents(storageService.getEvents());
    setRegistrations(storageService.getRegistrations());
    setAnnouncements(storageService.getAnnouncements());
    setResults(storageService.getResults());
    setDocuments(storageService.getDocuments());
    setConfig(storageService.getConfig());
  };

  useEffect(() => {
    storageService.init();
    loadData();
  }, []);

  const activeSpace: 'public' | 'admin' = activeTab.startsWith('admin_') ? 'admin' : 'public';

  const handleAdminLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    setIsAdminLoginModalOpen(false);
    setActiveTab('admin_attendance');
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setActiveTab('news');
  };

  const handleOpenRegister = (event: ASEvent) => {
    setSelectedEventForRegister(event);
  };

  const handleSaveEvent = (evt: ASEvent) => {
    storageService.saveEvent(evt);
    loadData();
  };

  const handleDeleteEvent = (id: string) => {
    storageService.deleteEvent(id);
    loadData();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col antialiased pb-20 md:pb-8">
      {/* Navigation Header */}
      <Header
        config={config}
        activeSpace={activeSpace}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isAdminLoggedIn={isAdminLoggedIn}
        onOpenAdminLogin={() => setIsAdminLoginModalOpen(true)}
        onAdminLogout={handleAdminLogout}
      />

      {/* Main Content View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 pt-6">
        {/* PUBLIC SPACE VIEWS */}
        {activeTab === 'news' && <NewsFeed announcements={announcements} />}

        {activeTab === 'calendar' && (
          <CalendarView
            events={events}
            registrations={registrations}
            onOpenRegister={handleOpenRegister}
          />
        )}

        {activeTab === 'results' && <ResultsView results={results} />}

        {activeTab === 'documents' && <DocumentsView documents={documents} config={config} />}

        {/* ADMIN SPACE VIEWS (Protected) */}
        {activeSpace === 'admin' && !isAdminLoggedIn ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 shadow-sm max-w-lg mx-auto space-y-4 my-8">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto text-2xl">
              🔒
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">Espace Réservé aux Professeurs d'EPS</h2>
            <p className="text-xs text-slate-500">
              Veuillez saisir votre code d'accès administrateur AS pour accéder au suivi des présences et à la gestion des rencontres.
            </p>
            <button
              onClick={() => setIsAdminLoginModalOpen(true)}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
            >
              Se Connecter à l'Espace EPS (Code: EPS2025)
            </button>
          </div>
        ) : (
          <>
            {activeTab === 'admin_events' && (
              <EventManager
                events={events}
                onSaveEvent={handleSaveEvent}
                onDeleteEvent={handleDeleteEvent}
                teachers={config.teachers}
              />
            )}

            {activeTab === 'admin_attendance' && (
              <AttendanceSheet events={events} config={config} />
            )}

            {activeTab === 'admin_stats' && <StatisticsView />}

            {activeTab === 'admin_content' && (
              <ContentManager
                announcements={announcements}
                results={results}
                config={config}
                onRefresh={loadData}
              />
            )}
          </>
        )}
      </main>

      {/* Quick Registration Modal */}
      {selectedEventForRegister && (
        <RegistrationModule
          event={selectedEventForRegister}
          onClose={() => setSelectedEventForRegister(null)}
          onSuccess={() => {
            loadData();
          }}
        />
      )}

      {/* Admin Login Modal */}
      {isAdminLoginModalOpen && (
        <AdminLoginModal
          currentCode={config.adminCode}
          onLoginSuccess={handleAdminLoginSuccess}
          onClose={() => setIsAdminLoginModalOpen(false)}
        />
      )}

      {/* Bottom Navigation for Mobile */}
      <BottomNav
        activeSpace={activeSpace}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isAdminLoggedIn={isAdminLoggedIn}
        onOpenAdminLogin={() => setIsAdminLoginModalOpen(true)}
      />
    </div>
  );
}

export default App;
