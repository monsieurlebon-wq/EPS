import React, { useState } from 'react';
import { storageService } from '../../services/storageService';
import { exportService } from '../../services/exportService';
import { BarChart3, Users, Award, Download, Search, CheckCircle2, TrendingUp } from 'lucide-react';

export const StatisticsView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState<string>('all');

  const stats = storageService.getStudentStats();
  const classes = Array.from(new Set(stats.map((s) => s.studentClass)));

  const filteredStats = stats.filter((s) => {
    const matchesSearch = s.fullName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = selectedClass === 'all' || s.studentClass === selectedClass;
    return matchesSearch && matchesClass;
  });

  // Calculate overall metrics
  const totalStudents = stats.length;
  const totalPresences = stats.reduce((sum, s) => sum + s.totalPresent, 0);
  const totalRegistrations = stats.reduce((sum, s) => sum + s.totalRegistered, 0);
  const globalRate = totalRegistrations > 0 ? Math.round((totalPresences / totalRegistrations) * 100) : 0;

  const handleExportCSV = () => {
    exportService.exportStudentStatsCSV(stats);
  };

  return (
    <div className="space-y-6">
      {/* Metrics Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase">Licenciés Actifs</p>
            <p className="text-2xl font-black text-slate-900">{totalStudents} élèves</p>
            <p className="text-[11px] text-slate-500 mt-0.5">{totalRegistrations} participations enregistrées</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase">Présences Effectives</p>
            <p className="text-2xl font-black text-slate-900">{totalPresences}</p>
            <p className="text-[11px] text-emerald-700 font-semibold mt-0.5">Sur le terrain le mercredi</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase">Taux d'Assiduité Global</p>
            <p className="text-2xl font-black text-purple-900">{globalRate}%</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Assiduité moyenne des participants</p>
          </div>
        </div>
      </div>

      {/* Filter and Export Toolbar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher un élève..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Toutes les classes</option>
            {classes.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleExportCSV}
          className="w-full sm:w-auto px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md shadow-emerald-200 transition-all flex items-center justify-center gap-2 shrink-0"
        >
          <Download className="w-4 h-4" /> Exporter Bilan Annuel (CSV Excel)
        </button>
      </div>

      {/* Student Participation Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-blue-600" /> Récapitulatif Annuel des Participations Élèves
          </h3>
          <span className="text-xs text-slate-500 font-medium">
            Alimente le bilan annuel de l'AS
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Élève</th>
                <th className="py-3 px-4">Classe</th>
                <th className="py-3 px-4">Catégorie</th>
                <th className="py-3 px-4 text-center">Présences</th>
                <th className="py-3 px-4 text-center">Absences</th>
                <th className="py-3 px-4 text-center">Assiduité</th>
                <th className="py-3 px-4">Sports Pratiqués</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStats.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 font-medium">
                    Aucun élève trouvé.
                  </td>
                </tr>
              ) : (
                filteredStats.map((s, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80 transition-all">
                    <td className="py-3 px-4 font-extrabold text-slate-900 flex items-center gap-2">
                      {idx < 3 && <Award className="w-4 h-4 text-amber-500 shrink-0" />}
                      {s.fullName}
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-700">{s.studentClass}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-800 rounded-md font-bold text-[10px]">
                        {s.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-700">
                      {s.totalPresent}
                    </td>
                    <td className="py-3 px-4 text-center font-semibold text-rose-600">
                      {s.totalAbsent}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        s.presenceRate >= 80
                          ? 'bg-emerald-100 text-emerald-800'
                          : s.presenceRate >= 50
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}>
                        {s.presenceRate}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {s.sportsPracticed.join(', ')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
