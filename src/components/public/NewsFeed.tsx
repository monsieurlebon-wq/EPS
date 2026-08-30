import React, { useState } from 'react';
import { Announcement } from '../../types';
import { AlertTriangle, Trophy, CloudRain, Info, Pin, Search, Calendar, User } from 'lucide-react';

interface NewsFeedProps {
  announcements: Announcement[];
}

export const NewsFeed: React.FC<NewsFeedProps> = ({ announcements }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAnnouncements = announcements.filter((ann) => {
    const matchesCategory = selectedCategory === 'all' || ann.category === selectedCategory;
    const matchesSearch =
      ann.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ann.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ann.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const pinnedList = filteredAnnouncements.filter((a) => a.pinned);
  const normalList = filteredAnnouncements.filter((a) => !a.pinned);

  const getCategoryBadge = (category: Announcement['category']) => {
    switch (category) {
      case 'urgent':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800 border border-red-200">
            <AlertTriangle className="w-3.5 h-3.5 text-red-600" /> URGENT
          </span>
        );
      case 'resultat':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
            <Trophy className="w-3.5 h-3.5 text-amber-600" /> RÉSULTAT
          </span>
        );
      case 'meteo':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-800 border border-sky-200">
            <CloudRain className="w-3.5 h-3.5 text-sky-600" /> MÉTÉO / INFO
          </span>
        );
      case 'entrainement':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
            🏃 ENTRAÎNEMENT
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200">
            <Info className="w-3.5 h-3.5 text-blue-600" /> INFORMATION
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Search & Category Filter */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher une annonce..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
            {[
              { id: 'all', label: 'Toutes' },
              { id: 'urgent', label: '🚨 Urgences' },
              { id: 'resultat', label: '🏆 Résultats' },
              { id: 'info', label: 'ℹ️ Infos' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Urgent Highlight Box if there's high priority urgent news */}
      {announcements.some((a) => a.category === 'urgent' && a.priority === 'high') && (
        <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-4 text-red-900 shadow-sm animate-pulse flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-sm text-red-900">Alerte de dernière minute AS</h4>
            <p className="text-xs text-red-800 mt-1">
              Des modifications de dernière minute (météo / transport) sont publiées ci-dessous. Consultez régulièrement le fil !
            </p>
          </div>
        </div>
      )}

      {/* Announcements List */}
      <div className="space-y-4">
        {filteredAnnouncements.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 text-slate-500 space-y-2">
            <Info className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="font-medium text-sm">Aucune annonce trouvée dans cette catégorie.</p>
          </div>
        ) : (
          <>
            {/* Pinned items */}
            {pinnedList.map((ann) => (
              <article
                key={ann.id}
                className="bg-white rounded-2xl p-5 border-2 border-blue-200 shadow-md relative overflow-hidden transition-all hover:shadow-lg"
              >
                <div className="absolute top-0 right-0 bg-blue-600 text-white px-3 py-1 rounded-bl-xl text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <Pin className="w-3 h-3" /> Épinglé
                </div>
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 pr-20">
                    {getCategoryBadge(ann.category)}
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {ann.date}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">{ann.title}</h3>
                  <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">{ann.content}</p>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1 font-medium">
                      <User className="w-3.5 h-3.5 text-blue-600" /> {ann.author}
                    </span>
                  </div>
                </div>
              </article>
            ))}

            {/* Standard items */}
            {normalList.map((ann) => (
              <article
                key={ann.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm transition-all hover:shadow-md space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {getCategoryBadge(ann.category)}
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {ann.date}
                    </span>
                  </div>
                </div>

                <h3 className="text-base font-bold text-slate-900 leading-snug">{ann.title}</h3>
                <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">{ann.content}</p>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1 font-medium">
                    <User className="w-3.5 h-3.5 text-blue-600" /> {ann.author}
                  </span>
                </div>
              </article>
            ))}
          </>
        )}
      </div>
    </div>
  );
};
