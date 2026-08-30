import React, { useState } from 'react';
import { CompetitionResult } from '../../types';
import { Trophy, Medal, Award, Calendar, Users, Star, Search } from 'lucide-react';

interface ResultsViewProps {
  results: CompetitionResult[];
}

export const ResultsView: React.FC<ResultsViewProps> = ({ results }) => {
  const [selectedSport, setSelectedSport] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const sports = Array.from(new Set(results.map((r) => r.sport)));

  const filteredResults = results.filter((res) => {
    const matchesSport = selectedSport === 'all' || res.sport === selectedSport;
    const matchesLevel = selectedLevel === 'all' || res.level === selectedLevel;
    const matchesSearch =
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.participants.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSport && matchesLevel && matchesSearch;
  });

  const getLevelBadge = (level: CompetitionResult['level']) => {
    switch (level) {
      case 'national':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-purple-800 border border-purple-200">🇫🇷 Championnat National</span>;
      case 'academique':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200">🎓 Académique</span>;
      case 'departemental':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">🚩 Départemental</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">📍 District</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white rounded-3xl p-6 shadow-md space-y-3">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl">
            <Trophy className="w-8 h-8 text-amber-200" />
          </div>
          <div>
            <h2 className="text-xl font-black">Palmarès & Résultats de l'AS</h2>
            <p className="text-xs text-amber-100 mt-0.5">
              Retrouvez l'ensemble des podiums, médailles et classements de nos équipes UNSS.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher un résultat ou élève..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-all"
            />
          </div>

          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="all">Tous les niveaux</option>
              <option value="district">District</option>
              <option value="departemental">Départemental</option>
              <option value="academique">Académique</option>
              <option value="national">National</option>
            </select>

            <select
              value={selectedSport}
              onChange={(e) => setSelectedSport(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="all">Tous les sports</option>
              {sports.map((sport) => (
                <option key={sport} value={sport}>
                  {sport}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results List */}
      <div className="space-y-4">
        {filteredResults.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 text-slate-500 space-y-2">
            <Award className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="font-medium text-sm">Aucun résultat trouvé pour cette recherche.</p>
          </div>
        ) : (
          filteredResults.map((res) => (
            <div
              key={res.id}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm transition-all hover:shadow-md space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  {getLevelBadge(res.level)}
                  <span className="font-bold text-slate-800 text-xs px-2.5 py-1 bg-slate-100 rounded-lg">
                    ⚽ {res.sport}
                  </span>
                </div>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {res.date}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold text-slate-900 leading-snug">{res.title}</h3>
                  <span className="px-3 py-1 bg-amber-100 text-amber-900 border border-amber-300 font-extrabold text-xs rounded-xl shrink-0 flex items-center gap-1 shadow-xs">
                    <Medal className="w-3.5 h-3.5 text-amber-600" /> {res.rank}
                  </span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">{res.summary}</p>
              </div>

              {/* Podium graphic if available */}
              {res.podium && res.podium.length > 0 && (
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-200 space-y-2">
                  <span className="text-xs font-bold text-amber-900 flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-600" /> Podium de la compétition :
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {res.podium.map((p) => (
                      <div
                        key={p.rank}
                        className={`p-2.5 rounded-xl border text-xs font-medium flex items-center gap-2 ${
                          p.rank === 1
                            ? 'bg-amber-100 border-amber-300 text-amber-900 font-bold'
                            : p.rank === 2
                            ? 'bg-slate-100 border-slate-300 text-slate-800'
                            : 'bg-amber-50 border-amber-200 text-amber-800'
                        }`}
                      >
                        <span className="text-base">
                          {p.rank === 1 ? '🥇' : p.rank === 2 ? '🥈' : '🥉'}
                        </span>
                        <div>
                          <p className="text-[10px] text-slate-500 font-bold">Rang #{p.rank}</p>
                          <p className="truncate">{p.name}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Participants list */}
              {res.participants && res.participants.length > 0 && (
                <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 space-y-1">
                  <span className="font-bold text-slate-800 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-blue-600" /> Élèves participants :
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {res.participants.map((name, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium">
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
