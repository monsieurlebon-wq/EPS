import React, { useState } from 'react';
import { ASEvent, CATEGORY_OPTIONS, CategoryCode, TransportType } from '../../types';
import { Plus, Edit2, Trash2, Ban, Archive, CheckCircle2, Calendar, Clock, MapPin, Users, X } from 'lucide-react';

interface EventManagerProps {
  events: ASEvent[];
  onSaveEvent: (event: ASEvent) => void;
  onDeleteEvent: (id: string) => void;
  teachers: string[];
}

export const EventManager: React.FC<EventManagerProps> = ({ events, onSaveEvent, onDeleteEvent, teachers }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<ASEvent | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [sport, setSport] = useState('Futsal');
  const [eventType, setEventType] = useState<ASEvent['eventType']>('mercredi_rencontre');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState('13:30');
  const [endTime, setEndTime] = useState('16:30');
  const [location, setLocation] = useState('Gymnase de l\'établissement');
  const [transportType, setTransportType] = useState<TransportType>('bus');
  const [maxSeats, setMaxSeats] = useState(25);
  const [responsibleTeacher, setResponsibleTeacher] = useState(teachers[0] || 'M. Martin');
  const [description, setDescription] = useState('');
  const [pickupLocationsText, setPickupLocationsText] = useState('Portail Principal du Collège (13h15)\nGymnase Municipal (13h40)');
  const [selectedCategories, setSelectedCategories] = useState<CategoryCode[]>(['BG', 'BF', 'MG', 'MF']);

  const handleOpenCreate = () => {
    setEditingEvent(null);
    setTitle('');
    setSport('Futsal');
    setEventType('mercredi_rencontre');
    setDate(new Date().toISOString().split('T')[0]);
    setStartTime('13:30');
    setEndTime('16:30');
    setLocation('Gymnase de l\'établissement');
    setTransportType('bus');
    setMaxSeats(25);
    setResponsibleTeacher(teachers[0] || 'M. Martin');
    setDescription('');
    setPickupLocationsText('Portail Principal du Collège (13h15)');
    setSelectedCategories(['BG', 'BF', 'MG', 'MF']);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (evt: ASEvent) => {
    setEditingEvent(evt);
    setTitle(evt.title);
    setSport(evt.sport);
    setEventType(evt.eventType);
    setDate(evt.date);
    setStartTime(evt.startTime);
    setEndTime(evt.endTime);
    setLocation(evt.location);
    setTransportType(evt.transportType);
    setMaxSeats(evt.maxSeats);
    setResponsibleTeacher(evt.responsibleTeacher);
    setDescription(evt.description);
    setPickupLocationsText((evt.pickupLocations || []).join('\n'));
    setSelectedCategories(evt.categoriesAllowed || ['BG', 'BF', 'MG', 'MF']);
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEvt: ASEvent = {
      id: editingEvent ? editingEvent.id : 'evt-' + Date.now(),
      title: title.trim(),
      sport: sport.trim(),
      eventType,
      date,
      startTime,
      endTime,
      location: location.trim(),
      transportType,
      maxSeats: Number(maxSeats),
      responsibleTeacher,
      description: description.trim(),
      pickupLocations: pickupLocationsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      categoriesAllowed: selectedCategories,
      isCancelled: editingEvent?.isCancelled || false,
      isArchived: editingEvent?.isArchived || false,
    };

    onSaveEvent(newEvt);
    setIsFormOpen(false);
  };

  const handleToggleCancel = (evt: ASEvent) => {
    const updated = { ...evt, isCancelled: !evt.isCancelled };
    onSaveEvent(updated);
  };

  const handleToggleArchive = (evt: ASEvent) => {
    const updated = { ...evt, isArchived: !evt.isArchived };
    onSaveEvent(updated);
  };

  const toggleCategory = (code: CategoryCode) => {
    if (selectedCategories.includes(code)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== code));
    } else {
      setSelectedCategories([...selectedCategories, code]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top action bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-extrabold text-slate-900 text-base">Gestion du Calendrier & des Rencontres</h3>
          <p className="text-xs text-slate-500">Créez ou modifiez les entraînements et compétitions du mercredi.</p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md shadow-blue-200 transition-all flex items-center justify-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" /> Créer un Nouvel Événement
        </button>
      </div>

      {/* Events List for Admin */}
      <div className="space-y-4">
        {events.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 text-slate-500">
            Aucun événement enregistré. Cliquez sur le bouton ci-dessus pour en créer un.
          </div>
        ) : (
          events.map((evt) => (
            <div
              key={evt.id}
              className={`bg-white rounded-2xl p-5 border shadow-sm transition-all space-y-4 ${
                evt.isCancelled
                  ? 'border-red-200 bg-red-50/50'
                  : evt.isArchived
                  ? 'border-slate-200 bg-slate-50 opacity-60'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-sm">{evt.title}</span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-blue-100 text-blue-800">
                    {evt.sport}
                  </span>
                  {evt.isCancelled && <span className="text-xs px-2 py-0.5 rounded-full font-bold bg-red-600 text-white">ANNULÉ</span>}
                  {evt.isArchived && <span className="text-xs px-2 py-0.5 rounded-full font-bold bg-slate-600 text-white">ARCHIVÉ</span>}
                </div>

                {/* Admin Actions */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleOpenEdit(evt)}
                    className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all"
                    title="Modifier l'événement"
                  >
                    <Edit2 className="w-3.5 h-3.5" /> Éditer
                  </button>

                  <button
                    onClick={() => handleToggleCancel(evt)}
                    className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                      evt.isCancelled ? 'text-emerald-700 hover:bg-emerald-50' : 'text-amber-700 hover:bg-amber-50'
                    }`}
                  >
                    {evt.isCancelled ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
                    {evt.isCancelled ? 'Réactiver' : 'Annuler'}
                  </button>

                  <button
                    onClick={() => handleToggleArchive(evt)}
                    className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all"
                  >
                    <Archive className="w-3.5 h-3.5" /> {evt.isArchived ? 'Désarchiver' : 'Archiver'}
                  </button>

                  <button
                    onClick={() => {
                      if (window.confirm('Supprimer définitivement cet événement et toutes ses inscriptions ?')) {
                        onDeleteEvent(evt.id);
                      }
                    }}
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg text-xs font-semibold transition-all"
                    title="Supprimer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Event details summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-blue-600" /> {evt.date}
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-blue-600" /> {evt.startTime} - {evt.endTime}
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" /> {evt.location}
                </div>
                <div className="flex items-center gap-1.5 font-bold text-slate-800">
                  <Users className="w-3.5 h-3.5 text-blue-600" /> Max {evt.maxSeats} places ({evt.transportType})
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal Form for Create / Edit */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-100 relative space-y-5 my-8">
            <button
              onClick={() => setIsFormOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                {editingEvent ? 'Modifier l\'Événement' : 'Créer un Nouvel Événement AS'}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Configurez la date, les lieux, l'horaire et la jauge de places pour la rencontre ou l'entraînement.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">Titre de l'événement *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Championnat District Futsal Collège"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Discipline / Sport *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Futsal, Badminton, Escalade..."
                    value={sport}
                    onChange={(e) => setSport(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Type d'événement *</label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value as ASEvent['eventType'])}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  >
                    <option value="mercredi_rencontre">Rencontre Mercredi UNSS</option>
                    <option value="entrainement">Entraînement Semaine</option>
                    <option value="stage">Stage / Formation Jeunes Officiels</option>
                    <option value="evenement_special">Événement Spécial / Fête AS</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Date *</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Départ *</label>
                    <input
                      type="time"
                      required
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Retour prévu *</label>
                    <input
                      type="time"
                      required
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Mode de Transport *</label>
                  <select
                    value={transportType}
                    onChange={(e) => setTransportType(e.target.value as TransportType)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  >
                    <option value="bus">Bus Commandé AS</option>
                    <option value="minibus">Minibus Établissement</option>
                    <option value="sur_place">Sur place / Gymnase Collège</option>
                    <option value="rdv_site">Rendez-vous sur site</option>
                    <option value="covoiturage">Covoiturage Parents</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Limite de Places (Jauge) *</label>
                  <input
                    type="number"
                    min="1"
                    max="200"
                    required
                    value={maxSeats}
                    onChange={(e) => setMaxSeats(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Lieu précis *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Gymnase Pasteur"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Professeur Référent *</label>
                  <select
                    value={responsibleTeacher}
                    onChange={(e) => setResponsibleTeacher(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  >
                    {teachers.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Description & Instructions logistiques</label>
                <textarea
                  rows={2}
                  placeholder="Consignes tenues, pique-nique, maillots fournis..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Points de ramassage / rendez-vous (1 par ligne)</label>
                <textarea
                  rows={2}
                  placeholder="Portail Principal du Collège (13h15)"
                  value={pickupLocationsText}
                  onChange={(e) => setPickupLocationsText(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">Catégories autorisées</label>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORY_OPTIONS.map((cat) => {
                    const active = selectedCategories.includes(cat.code);
                    return (
                      <button
                        type="button"
                        key={cat.code}
                        onClick={() => toggleCategory(cat.code)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                          active
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {cat.code}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-md shadow-blue-200"
                >
                  Enregistrer l'Événement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
