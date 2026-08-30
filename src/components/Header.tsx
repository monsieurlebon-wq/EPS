import React from 'react';
import { ASConfig } from '../types';
import { Shield, Lock, LogOut } from 'lucide-react';

interface HeaderProps {
  config: ASConfig;
  activeSpace: 'public' | 'admin';
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAdminLoggedIn: boolean;
  onOpenAdminLogin: () => void;
  onAdminLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  config,
  activeSpace,
  activeTab,
  setActiveTab,
  isAdminLoggedIn,
  onOpenAdminLogin,
  onAdminLogout,
}) => {
  return (
    <header className="bg-slate-900 text-white sticky top-0 z-40 shadow-lg border-b border-slate-800">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('news')}>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-md shadow-blue-500/20 text-xl font-bold">
            🏆
          </div>
          <div>
            <h1 className="font-extrabold text-base leading-tight tracking-tight flex items-center gap-1.5">
              {config.asName}
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                UNSS
              </span>
            </h1>
            <p className="text-xs text-slate-400 font-medium">{config.schoolName}</p>
          </div>
        </div>

        {/* Right Admin Access Toggle */}
        <div className="flex items-center gap-2">
          {isAdminLoggedIn ? (
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                <Shield className="w-3.5 h-3.5" /> Mode Professeur EPS
              </span>
              <button
                onClick={onAdminLogout}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition-all flex items-center gap-1 border border-slate-700"
                title="Déconnexion admin"
              >
                <LogOut className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Déconnexion</span>
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAdminLogin}
              className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-600/30 flex items-center gap-1.5 border border-blue-500/50"
            >
              <Lock className="w-3.5 h-3.5" /> Espace Profs EPS
            </button>
          )}
        </div>
      </div>

      {/* Main Navigation Tabs */}
      <div className="bg-slate-950 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto no-scrollbar flex items-center gap-1 py-1.5 text-xs font-bold">
          {activeSpace === 'public' ? (
            <>
              <button
                onClick={() => setActiveTab('news')}
                className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'news'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                📢 Fil d'Actualité
              </button>

              <button
                onClick={() => setActiveTab('calendar')}
                className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'calendar'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                📅 Rencontres & Entraînements
              </button>

              <button
                onClick={() => setActiveTab('results')}
                className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'results'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                🥇 Palmarès & Résultats
              </button>

              <button
                onClick={() => setActiveTab('documents')}
                className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'documents'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                📁 Documents & Adhésion
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setActiveTab('admin_events')}
                className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'admin_events'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                🗓️ Gestion Événements
              </button>

              <button
                onClick={() => setActiveTab('admin_attendance')}
                className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'admin_attendance'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                📋 Feuille d'Appel Terrain
              </button>

              <button
                onClick={() => setActiveTab('admin_stats')}
                className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'admin_stats'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                📊 Bilan & Stats Annuel
              </button>

              <button
                onClick={() => setActiveTab('admin_content')}
                className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'admin_content'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                ⚙️ Annonces & Config
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
