import React from 'react';
import { Bell, Calendar, Trophy, FileText, ClipboardList, BarChart3, Lock } from 'lucide-react';

interface BottomNavProps {
  activeSpace: 'public' | 'admin';
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAdminLoggedIn: boolean;
  onOpenAdminLogin: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeSpace,
  activeTab,
  setActiveTab,
  isAdminLoggedIn,
  onOpenAdminLogin,
}) => {
  if (activeSpace === 'public') {
    return (
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md text-white border-t border-slate-800 shadow-2xl">
        <div className="grid grid-cols-5 h-16">
          <button
            onClick={() => setActiveTab('news')}
            className={`flex flex-col items-center justify-center gap-1 transition-all ${
              activeTab === 'news' ? 'text-blue-400 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Bell className="w-5 h-5" />
            <span className="text-[10px]">Actus</span>
          </button>

          <button
            onClick={() => setActiveTab('calendar')}
            className={`flex flex-col items-center justify-center gap-1 transition-all ${
              activeTab === 'calendar' ? 'text-blue-400 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Calendar className="w-5 h-5" />
            <span className="text-[10px]">Calendrier</span>
          </button>

          <button
            onClick={() => setActiveTab('results')}
            className={`flex flex-col items-center justify-center gap-1 transition-all ${
              activeTab === 'results' ? 'text-blue-400 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Trophy className="w-5 h-5" />
            <span className="text-[10px]">Palmarès</span>
          </button>

          <button
            onClick={() => setActiveTab('documents')}
            className={`flex flex-col items-center justify-center gap-1 transition-all ${
              activeTab === 'documents' ? 'text-blue-400 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-5 h-5" />
            <span className="text-[10px]">Docs</span>
          </button>

          <button
            onClick={isAdminLoggedIn ? () => setActiveTab('admin_attendance') : onOpenAdminLogin}
            className={`flex flex-col items-center justify-center gap-1 transition-all ${
              isAdminLoggedIn ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Lock className="w-5 h-5" />
            <span className="text-[10px]">Profs</span>
          </button>
        </div>
      </nav>
    );
  }

  // Admin Bottom Nav
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md text-white border-t border-slate-800 shadow-2xl">
      <div className="grid grid-cols-4 h-16">
        <button
          onClick={() => setActiveTab('admin_events')}
          className={`flex flex-col items-center justify-center gap-1 transition-all ${
            activeTab === 'admin_events' ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[10px]">Événements</span>
        </button>

        <button
          onClick={() => setActiveTab('admin_attendance')}
          className={`flex flex-col items-center justify-center gap-1 transition-all ${
            activeTab === 'admin_attendance' ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <ClipboardList className="w-5 h-5" />
          <span className="text-[10px]">Appel Terrain</span>
        </button>

        <button
          onClick={() => setActiveTab('admin_stats')}
          className={`flex flex-col items-center justify-center gap-1 transition-all ${
            activeTab === 'admin_stats' ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <BarChart3 className="w-5 h-5" />
          <span className="text-[10px]">Stats</span>
        </button>

        <button
          onClick={() => setActiveTab('news')}
          className="flex flex-col items-center justify-center gap-1 text-slate-400 hover:text-slate-200 transition-all"
        >
          <Bell className="w-5 h-5 text-blue-400" />
          <span className="text-[10px]">Vue Publique</span>
        </button>
      </div>
    </nav>
  );
};
