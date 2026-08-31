import React, { useState } from 'react';
import { ASEvent, Registration, CATEGORY_OPTIONS, CategoryCode } from '../../types';
import { storageService } from '../../services/storageService';
import { CheckCircle2, AlertTriangle, X, ShieldCheck, User, Phone, MapPin, Search, Trash2 } from 'lucide-react';

interface RegistrationModuleProps {
  event: ASEvent | null;
  onClose: () => void;
  onSuccess: () => void;
}

export const RegistrationModule: React.FC<RegistrationModuleProps> = ({ event, onClose, onSuccess }) => {
  const [studentLastName, setStudentLastName] = useState('');
  const [studentFirstName, setStudentFirstName] = useState('');
  const [studentClass, setStudentClass] = useState('4ème A');
  const [category, setCategory] = useState<CategoryCode>('MG');
  const [pickupLocation, setPickupLocation] = useState(event?.pickupLocations?.[0] || 'Portail Principal du Collège');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [parentConsent, setParentConsent] = useState(true);

  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Lookup section state
  const [lookupName, setLookupName] = useState('');
  const [lookupResults, setLookupResults] = useState<Registration[] | null>(null);

  if (!event) return null;

  const currentRegistrations = storageService.getRegistrationsByEvent(event.id);
  const isFull = currentRegistrations.length >= event.maxSeats;

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!studentLastName.trim() || !studentFirstName.trim() || !emergencyPhone.trim()) {
      setFeedback({ type: 'error', message: 'Veuillez remplir tous les champs obligatoires (Nom, Prénom, Téléphone d\'urgence).' });
      return;
    }

    if (!parentConsent) {
      setFeedback({ type: 'error', message: 'L\'accord parental est obligatoire pour s\'inscrire.' });
      return;
    }

    setIsSubmitting(true);

    const res = storageService.saveRegistration({
      eventId: event.id,
      studentLastName: studentLastName.trim(),
      studentFirstName: studentFirstName.trim(),
      studentClass,
      category,
      pickupLocation,
      emergencyPhone: emergencyPhone.trim(),
      parentConsent,
    });

    setIsSubmitting(false);

    if (res.success) {
      setFeedback({ type: 'success', message: res.message });
      onSuccess();
    } else {
      setFeedback({ type: 'error', message: res.message });
    }
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupName.trim()) return;
    const term = lookupName.trim().toLowerCase();
    const found = currentRegistrations.filter(
      (r) => r.studentLastName.toLowerCase().includes(term) || r.studentFirstName.toLowerCase().includes(term)
    );
    setLookupResults(found);
  };

  const handleCancelRegistration = (regId: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir annuler votre inscription à cet événement ?')) {
      storageService.deleteRegistration(regId);
      setLookupResults(null);
      setFeedback({ type: 'success', message: 'Inscription annulée avec succès.' });
      onSuccess();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-100 relative space-y-5 my-8">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div>
          <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-blue-100 text-blue-800 rounded-md">
            INSCRIPTION RENCONTRE AS
          </span>
          <h2 className="text-xl font-extrabold text-slate-900 mt-2">{event.title}</h2>
          <p className="text-xs text-slate-500 mt-1">
            Sport : <strong className="text-slate-800">{event.sport}</strong> | Date : <strong className="text-slate-800">{event.date}</strong> ({event.startTime} - {event.endTime})
          </p>
        </div>

        {/* Quota Indicator */}
        <div className={`p-3.5 rounded-2xl border flex items-center justify-between text-xs ${
          isFull ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-blue-50 border-blue-200 text-blue-900'
        }`}>
          <div className="flex items-center gap-2">
            {isFull ? <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" /> : <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />}
            <div>
              <p className="font-bold">
                {isFull ? 'Jauge maximale atteinte (' + event.maxSeats + ' places)' : 'Places disponibles : ' + (event.maxSeats - currentRegistrations.length) + ' / ' + event.maxSeats}
              </p>
              <p className="text-[11px] opacity-90">
                {isFull
                  ? 'Toute nouvelle inscription sera automatiquement classée en Liste d\'Attente.'
                  : 'Inscription instantanée sous réserve de licence UNSS à jour.'}
              </p>
            </div>
          </div>
        </div>

        {/* Feedback message */}
        {feedback && (
          <div className={`p-4 rounded-2xl border text-xs font-semibold flex items-center gap-2 ${
            feedback.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-red-50 border-red-200 text-red-900'
          }`}>
            {feedback.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />}
            <span>{feedback.message}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Nom de l'élève *</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="Ex: Lefebvre"
                  value={studentLastName}
                  onChange={(e) => setStudentLastName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Prénom de l'élève *</label>
              <input
                type="text"
                required
                placeholder="Ex: Lucas"
                value={studentFirstName}
                onChange={(e) => setStudentFirstName(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Classe *</label>
              <select
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              >
                {['6ème A', '6ème B', '5ème A', '5ème B', '4ème A', '4ème B', '3ème A', '3ème B', '2nde 1', '1ère Spó', 'Terminale'].map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Catégorie UNSS *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryCode)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              >
                {CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Lieu de ramassage / rendez-vous *</label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <select
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              >
                {event.pickupLocations?.map((loc, idx) => (
                  <option key={idx} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Téléphone portable contact urgence *</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                required
                placeholder="Ex: 06 12 34 56 78"
                value={emergencyPhone}
                onChange={(e) => setEmergencyPhone(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              />
            </div>
          </div>

          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 flex items-center gap-3">
            <input
              type="checkbox"
              id="parentConsent"
              checked={parentConsent}
              onChange={(e) => setParentConsent(e.target.checked)}
              className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            <label htmlFor="parentConsent" className="text-[11px] text-slate-700 cursor-pointer font-medium leading-tight">
              Je confirme avoir l'autorisation parentale pour participer à ce déplacement et aux rencontres sportives de l'AS.
            </label>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold transition-all"
            >
              Fermer
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full sm:w-1/2 py-2.5 text-white rounded-xl font-bold transition-all shadow-md flex items-center justify-center gap-2 ${
                isFull ? 'bg-amber-600 hover:bg-amber-700' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {isSubmitting ? 'Validation...' : isFull ? 'S\'inscrire en Liste d\'Attente' : 'Valider mon Inscription'}
            </button>
          </div>
        </form>

        {/* Existing Registration Lookup & Cancel */}
        <div className="pt-4 border-t border-slate-200 text-xs space-y-3">
          <p className="font-bold text-slate-800">Déjà inscrit ? Vérifier ou annuler mon inscription :</p>
          <form onSubmit={handleLookup} className="flex gap-2">
            <input
              type="text"
              placeholder="Saisissez votre Nom de famille..."
              value={lookupName}
              onChange={(e) => setLookupName(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="px-3 py-1.5 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-900 transition-all flex items-center gap-1 shrink-0"
            >
              <Search className="w-3.5 h-3.5" /> Chercher
            </button>
          </form>

          {lookupResults && (
            <div className="space-y-2 bg-slate-50 p-3 rounded-2xl border border-slate-200">
              {lookupResults.length === 0 ? (
                <p className="text-slate-500 text-center py-1">Aucune inscription trouvée sous ce nom.</p>
              ) : (
                lookupResults.map((r) => (
                  <div key={r.id} className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-slate-200 text-xs">
                    <div>
                      <p className="font-bold text-slate-900">{r.studentFirstName} {r.studentLastName.toUpperCase()}</p>
                      <p className="text-[11px] text-slate-500">{r.studentClass} • {r.pickupLocation} • {r.status.toUpperCase()}</p>
                    </div>
                    <button
                      onClick={() => handleCancelRegistration(r.id)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg font-semibold flex items-center gap-1 transition-all"
                      title="Annuler cette inscription"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Annuler
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
