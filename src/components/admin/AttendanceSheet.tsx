import React, { useState } from 'react';
import { ASEvent, AttendanceStatus, ASConfig, CATEGORY_OPTIONS, CategoryCode } from '../../types';
import { storageService } from '../../services/storageService';
import { pdfService } from '../../services/pdfService';
import { exportService } from '../../services/exportService';
import { CheckCircle2, XCircle, Clock, FileSpreadsheet, FileText, UserPlus, Search, Phone, Users, Plus, X } from 'lucide-react';

interface AttendanceSheetProps {
  events: ASEvent[];
  config: ASConfig;
}

export const AttendanceSheet: React.FC<AttendanceSheetProps> = ({ events, config }) => {
  const [selectedEventId, setSelectedEventId] = useState<string>(events[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);

  // Quick add student state
  const [quickLastName, setQuickLastName] = useState('');
  const [quickFirstName, setQuickFirstName] = useState('');
  const [quickClass, setQuickClass] = useState('4ème A');
  const [quickCategory, setQuickCategory] = useState<CategoryCode>('MG');
  const [quickEmergencyPhone, setQuickEmergencyPhone] = useState('');

  const currentEvent = events.find((e) => e.id === selectedEventId);
  const registrations = selectedEventId ? storageService.getRegistrationsByEvent(selectedEventId) : [];

  const filteredRegistrations = registrations.filter((r) => {
    const term = searchQuery.toLowerCase();
    return (
      r.studentLastName.toLowerCase().includes(term) ||
      r.studentFirstName.toLowerCase().includes(term) ||
      r.studentClass.toLowerCase().includes(term) ||
      r.category.toLowerCase().includes(term)
    );
  });

  const presentCount = registrations.filter((r) => r.attendanceStatus === 'present' || r.attendanceStatus === 'late').length;
  const absentCount = registrations.filter((r) => r.attendanceStatus === 'absent').length;
  const pendingCount = registrations.filter((r) => !r.attendanceStatus || r.attendanceStatus === 'pending').length;

  const handleStatusChange = (regId: string, status: AttendanceStatus) => {
    storageService.updateAttendanceStatus(regId, status);
    // Force re-render
    setSelectedEventId(selectedEventId);
  };

  const handleExportPDF = () => {
    if (!currentEvent) return;
    pdfService.generateAttendanceSheetPDF(currentEvent, registrations, config);
  };

  const handleExportCSV = () => {
    if (!currentEvent) return;
    exportService.exportEventRegistrationsCSV(currentEvent, registrations);
  };

  const handleQuickAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentEvent || !quickLastName.trim() || !quickFirstName.trim()) return;

    const res = storageService.saveRegistration({
      eventId: currentEvent.id,
      studentLastName: quickLastName.trim(),
      studentFirstName: quickFirstName.trim(),
      studentClass: quickClass,
      category: quickCategory,
      pickupLocation: currentEvent.pickupLocations?.[0] || 'Sur place',
      emergencyPhone: quickEmergencyPhone.trim() || 'Non renseigné',
      parentConsent: true,
    });

    if (res.registration) {
      storageService.updateAttendanceStatus(res.registration.id, 'present', 'Ajouté manuellement sur le terrain');
    }

    setIsQuickAddOpen(false);
    setQuickLastName('');
    setQuickFirstName('');
  };

  return (
    <div className="space-y-6">
      {/* Event Selector & Toolbar Header */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 w-full md:w-auto">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
              Sélectionner la rencontre ou l'événement
            </label>
            <select
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              className="w-full md:w-80 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {events.map((evt) => (
                <option key={evt.id} value={evt.id}>
                  {evt.date} - {evt.title} ({evt.sport})
                </option>
              ))}
            </select>
          </div>

          {currentEvent && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setIsQuickAddOpen(true)}
                className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all flex items-center gap-1.5"
              >
                <UserPlus className="w-4 h-4" /> Ajouter un élève sur le terrain
              </button>

              <button
                onClick={handleExportPDF}
                className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all flex items-center gap-1.5"
              >
                <FileText className="w-4 h-4" /> PDF Imprimable
              </button>

              <button
                onClick={handleExportCSV}
                className="px-3.5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold shadow-xs transition-all flex items-center gap-1.5"
              >
                <FileSpreadsheet className="w-4 h-4" /> Export CSV
              </button>
            </div>
          )}
        </div>

        {/* Real-time counters banner */}
        {currentEvent && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
              <p className="text-[10px] font-bold text-slate-500 uppercase">Total Inscrits</p>
              <p className="text-lg font-black text-slate-900">{registrations.length} / {currentEvent.maxSeats}</p>
            </div>

            <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-center text-emerald-900">
              <p className="text-[10px] font-bold uppercase">Présents</p>
              <p className="text-lg font-black">{presentCount}</p>
            </div>

            <div className="bg-rose-50 p-3 rounded-xl border border-rose-200 text-center text-rose-900">
              <p className="text-[10px] font-bold uppercase">Absents</p>
              <p className="text-lg font-black">{absentCount}</p>
            </div>

            <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-center text-amber-900">
              <p className="text-[10px] font-bold uppercase">En Attente</p>
              <p className="text-lg font-black">{pendingCount}</p>
            </div>
          </div>
        )}
      </div>

      {/* Search Input */}
      {currentEvent && (
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Filtrer l'émargement (Nom, Prénom, Classe...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xs"
          />
        </div>
      )}

      {/* Attendance List */}
      <div className="space-y-3">
        {!currentEvent ? (
          <div className="bg-white rounded-2xl p-8 text-center text-slate-500">
            Sélectionnez un événement pour afficher la feuille d'appel.
          </div>
        ) : filteredRegistrations.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center text-slate-500 space-y-2">
            <Users className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="font-bold text-sm">Aucun élève trouvé pour cette recherche.</p>
          </div>
        ) : (
          filteredRegistrations.map((reg, idx) => {
            const isPresent = reg.attendanceStatus === 'present';
            const isAbsent = reg.attendanceStatus === 'absent';
            const isLate = reg.attendanceStatus === 'late';

            return (
              <div
                key={reg.id}
                className={`bg-white rounded-2xl p-4 border shadow-xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isPresent
                    ? 'border-emerald-300 bg-emerald-50/20'
                    : isAbsent
                    ? 'border-rose-300 bg-rose-50/20'
                    : isLate
                    ? 'border-amber-300 bg-amber-50/20'
                    : 'border-slate-200'
                }`}
              >
                {/* Student Info */}
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-extrabold text-slate-900 text-base">
                        {reg.studentLastName.toUpperCase()} {reg.studentFirstName}
                      </h4>
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-800 font-bold text-[11px] rounded-md">
                        {reg.studentClass}
                      </span>
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-900 font-bold text-[11px] rounded-md">
                        {reg.category}
                      </span>
                      {reg.status === 'waitlist' && (
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-900 font-bold text-[10px] rounded-md">
                          Liste Attente
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-500 flex items-center gap-3">
                      <span>Ramassage : <strong className="text-slate-700">{reg.pickupLocation}</strong></span>
                      <span className="flex items-center gap-1 text-slate-600">
                        <Phone className="w-3 h-3 text-blue-600" /> {reg.emergencyPhone}
                      </span>
                    </p>

                    {reg.attendanceNote && (
                      <p className="text-[11px] text-amber-800 font-medium italic">
                        Note : {reg.attendanceNote}
                      </p>
                    )}
                  </div>
                </div>

                {/* Smartphone 1-Click Action Buttons */}
                <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                  <button
                    onClick={() => handleStatusChange(reg.id, 'present')}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-xs ${
                      isPresent
                        ? 'bg-emerald-600 text-white ring-2 ring-emerald-600 ring-offset-1'
                        : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" /> Présent
                  </button>

                  <button
                    onClick={() => handleStatusChange(reg.id, 'late')}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-xs ${
                      isLate
                        ? 'bg-amber-600 text-white ring-2 ring-amber-600 ring-offset-1'
                        : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                    }`}
                  >
                    <Clock className="w-4 h-4" /> Retard
                  </button>

                  <button
                    onClick={() => handleStatusChange(reg.id, 'absent')}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-xs ${
                      isAbsent
                        ? 'bg-rose-600 text-white ring-2 ring-rose-600 ring-offset-1'
                        : 'bg-rose-50 text-rose-800 hover:bg-rose-100'
                    }`}
                  >
                    <XCircle className="w-4 h-4" /> Absent
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal Quick Add Student on Field */}
      {isQuickAddOpen && currentEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative space-y-4">
            <button
              onClick={() => setIsQuickAddOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-emerald-600" /> Ajouter un Élève sur le Terrain
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Pour ajouter un élève non-inscrit qui monte dans le bus ou rejoint la rencontre.
              </p>
            </div>

            <form onSubmit={handleQuickAddSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nom de l'élève *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Martin"
                  value={quickLastName}
                  onChange={(e) => setQuickLastName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Prénom de l'élève *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Clara"
                  value={quickFirstName}
                  onChange={(e) => setQuickFirstName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Classe *</label>
                  <select
                    value={quickClass}
                    onChange={(e) => setQuickClass(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {['6ème A', '6ème B', '5ème A', '5ème B', '4ème A', '4ème B', '3ème A', '3ème B', '2nde 1', '1ère Spó', 'Terminale'].map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Catégorie *</label>
                  <select
                    value={quickCategory}
                    onChange={(e) => setQuickCategory(e.target.value as CategoryCode)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt.code} value={opt.code}>
                        {opt.code}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Téléphone Urgence</label>
                <input
                  type="tel"
                  placeholder="Ex: 06 00 00 00 00"
                  value={quickEmergencyPhone}
                  onChange={(e) => setQuickEmergencyPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsQuickAddOpen(false)}
                  className="w-1/2 py-2 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-all"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 shadow-md shadow-emerald-200 transition-all flex items-center justify-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Valider & Cocher Présent
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
