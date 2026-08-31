import React, { useState } from 'react';
import { ASEvent, Registration } from '../../types';
import { Calendar as CalendarIcon, Clock, MapPin, Bus, UserCheck, Users, Filter, CheckCircle2, AlertCircle } from 'lucide-react';

interface CalendarViewProps {
  events: ASEvent[];
  registrations: Registration[];
  onOpenRegister: (event: ASEvent) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({ events, registrations, onOpenRegister }) => {
  const [selectedSport, setSelectedSport] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');

  // Unique sports list
  const sports = Array.from(new Set(events.map((e) => e.sport)));

  const filteredEvents = events.filter((e) => {
    if (e.isArchived) return false;
    const matchesSport = selectedSport === 'all' || e.sport === selectedSport;
    const matchesType = selectedType === 'all' || e.eventType === selectedType;
    return matchesSport && matchesType;
  });

  const getTransportBadge = (type: ASEvent['transportType']) => {
    switch (type) {
      case 'bus':
        return <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200"><Bus className="w-3.5 h-3.5" /> Bus de l'AS</span>;
      case 'minibus':
        return <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-200"><Bus className="w-3.5 h-3.5" /> Minibus AS</span>;
      case 'sur_place':
        return <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200"><MapPin className="w-3.5 h-3.5" /> Sur place / Gymnase</span>;
      default:
        return <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg"><MapPin className="w-3.5 h-3.5" /> RDV sur site</span>;
    }
  };

  const getEventTypeLabel = (type: ASEvent['eventType']) => {
    switch (type) {
      case 'mercredi_rencontre':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">🏆 Mercredi Rencontre</span>;
      case 'entrainement':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">🏃 Entraînement</span>;
      case 'stage':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-purple-800 border border-purple-200">🎓 Stage / Formation</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800">Événement</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-900 text-sm">Filtrer le calendrier des activités</h3>
          </div>

          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            {/* Type selector */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Tous les types d'événements</option>
              <option value="mercredi_rencontre">Rencontres du Mercredi</option>
              <option value="entrainement">Entraînements de semaine</option>
              <option value="stage">Stages & Formations</option>
            </select>

            {/* Sport selector */}
            <select
              value={selectedSport}
              onChange={(e) => setSelectedSport(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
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

      {/* Events List */}
      <div className="space-y-4">
        {filteredEvents.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 text-slate-500 space-y-2">
            <CalendarIcon className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="font-medium text-sm">Aucun événement ne correspond aux critères sélectionnés.</p>
          </div>
        ) : (
          filteredEvents.map((evt) => {
            const registeredList = registrations.filter((r) => r.eventId === evt.id && r.status !== 'cancelled');
            const registeredCount = registeredList.length;
            const remainingSeats = Math.max(0, evt.maxSeats - registeredCount);
            const isFull = remainingSeats === 0;

            return (
              <div
                key={evt.id}
                className={`bg-white rounded-2xl p-5 border shadow-sm transition-all hover:shadow-md space-y-4 ${
                  evt.isCancelled ? 'border-red-200 bg-red-50/40 opacity-75' : 'border-slate-200'
                }`}
              >
                {/* Event Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    {getEventTypeLabel(evt.eventType)}
                    <span className="font-bold text-slate-800 text-xs px-2.5 py-1 bg-slate-100 rounded-lg">
                      ⚽ {evt.sport}
                    </span>
                  </div>
                  {getTransportBadge(evt.transportType)}
                </div>

                {/* Event Info */}
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">{evt.title}</h3>
                    {evt.isCancelled && (
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-600 text-white shrink-0">
                        ANNULÉ
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{evt.description}</p>
                </div>

                {/* Logistics details grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700 bg-slate-50 rounded-xl p-3 border border-slate-100">
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4 text-blue-600 shrink-0" />
                    <span className="font-semibold text-slate-900">Date :</span>
                    <span>{new Date(evt.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                    <span className="font-semibold text-slate-900">Horaires :</span>
                    <span>{evt.startTime} - {evt.endTime}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                    <span className="font-semibold text-slate-900">Lieu :</span>
                    <span>{evt.location}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-blue-600 shrink-0" />
                    <span className="font-semibold text-slate-900">Professeur :</span>
                    <span>{evt.responsibleTeacher}</span>
                  </div>
                </div>

                {/* Pickup places if specified */}
                {evt.pickupLocations && evt.pickupLocations.length > 0 && (
                  <div className="text-xs text-slate-600 space-y-1">
                    <span className="font-bold text-slate-800">Points de ramassage / RDV :</span>
                    <ul className="list-disc list-inside pl-1 space-y-0.5 text-slate-700">
                      {evt.pickupLocations.map((loc, idx) => (
                        <li key={idx}>{loc}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Jauge / Seat Capacity Progress & Registration Button */}
                <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="w-full sm:w-1/2 space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <span className="flex items-center gap-1 text-slate-700">
                        <Users className="w-4 h-4 text-blue-600" /> Jauge d'inscriptions
                      </span>
                      <span className={isFull ? 'text-amber-700 font-bold' : 'text-slate-700'}>
                        {registeredCount} / {evt.maxSeats} places ({isFull ? 'Complet - Liste attente' : `${remainingSeats} restant(es)`})
                      </span>
                    </div>

                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isFull
                            ? 'bg-amber-500'
                            : registeredCount / evt.maxSeats > 0.8
                            ? 'bg-orange-500'
                            : 'bg-blue-600'
                        }`}
                        style={{ width: `${Math.min(100, (registeredCount / evt.maxSeats) * 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="w-full sm:w-auto">
                    {evt.isCancelled ? (
                      <button disabled className="w-full sm:w-auto px-5 py-2.5 bg-slate-200 text-slate-500 text-xs font-bold rounded-xl cursor-not-allowed">
                        Événement Annulé
                      </button>
                    ) : (
                      <button
                        onClick={() => onOpenRegister(evt)}
                        className={`w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 ${
                          isFull
                            ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-200'
                            : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200'
                        }`}
                      >
                        {isFull ? (
                          <>
                            <AlertCircle className="w-4 h-4" /> S'inscrire sur Liste d'Attente
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-4 h-4" /> S'inscrire à cette rencontre
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
