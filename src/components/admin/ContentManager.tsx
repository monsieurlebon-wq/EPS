import React, { useState } from 'react';
import { Announcement, CompetitionResult, ASConfig } from '../../types';
import { storageService } from '../../services/storageService';
import { Plus, Trash2, Pin, Trophy, Bell, RotateCcw, Save, CheckCircle2, X } from 'lucide-react';

interface ContentManagerProps {
  announcements: Announcement[];
  results: CompetitionResult[];
  config: ASConfig;
  onRefresh: () => void;
}

export const ContentManager: React.FC<ContentManagerProps> = ({ announcements, results, config, onRefresh }) => {
  const [activeTab, setActiveTab] = useState<'announcements' | 'results' | 'config'>('announcements');

  // Announcement Form State
  const [isAnnModalOpen, setIsAnnModalOpen] = useState(false);
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');
  const [annCategory, setAnnCategory] = useState<Announcement['category']>('info');
  const [annPriority, setAnnPriority] = useState<Announcement['priority']>('normal');
  const [annAuthor, setAnnAuthor] = useState('Équipe EPS');
  const [annPinned, setAnnPinned] = useState(false);

  // Competition Result Form State
  const [isResModalOpen, setIsResModalOpen] = useState(false);
  const [resTitle, setResTitle] = useState('');
  const [resSport, setResSport] = useState('Futsal');
  const [resDate, setResDate] = useState(new Date().toISOString().split('T')[0]);
  const [resLevel, setResLevel] = useState<CompetitionResult['level']>('district');
  const [resRank, setResRank] = useState('1ère Place 🏆');
  const [resSummary, setResSummary] = useState('');
  const [resParticipantsText, setResParticipantsText] = useState('');

  // Config State
  const [schoolName, setSchoolName] = useState(config.schoolName);
  const [asName, setAsName] = useState(config.asName);
  const [unssDistrict, setUnssDistrict] = useState(config.unssDistrict);
  const [adminCode, setAdminCode] = useState(config.adminCode);
  const [teachersText, setTeachersText] = useState(config.teachers.join('\n'));
  const [configSuccess, setConfigSuccess] = useState('');

  // Announcement Handlers
  const handleSaveAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim()) return;

    storageService.saveAnnouncement({
      id: 'ann-' + Date.now(),
      title: annTitle.trim(),
      content: annContent.trim(),
      category: annCategory,
      priority: annPriority,
      date: new Date().toISOString().split('T')[0],
      author: annAuthor.trim() || 'Équipe EPS',
      pinned: annPinned,
    });

    setIsAnnModalOpen(false);
    setAnnTitle('');
    setAnnContent('');
    onRefresh();
  };

  const handleDeleteAnnouncement = (id: string) => {
    if (window.confirm('Supprimer cette annonce ?')) {
      storageService.deleteAnnouncement(id);
      onRefresh();
    }
  };

  // Result Handlers
  const handleSaveResult = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resTitle.trim() || !resRank.trim()) return;

    storageService.saveResult({
      id: 'res-' + Date.now(),
      title: resTitle.trim(),
      sport: resSport.trim(),
      date: resDate,
      level: resLevel,
      rank: resRank.trim(),
      summary: resSummary.trim(),
      participants: resParticipantsText.split('\n').map((s) => s.trim()).filter(Boolean),
    });

    setIsResModalOpen(false);
    setResTitle('');
    setResSummary('');
    onRefresh();
  };

  const handleDeleteResult = (id: string) => {
    if (window.confirm('Supprimer ce résultat du palmarès ?')) {
      storageService.deleteResult(id);
      onRefresh();
    }
  };

  // Config Save Handler
  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    const newConfig: ASConfig = {
      schoolName: schoolName.trim(),
      asName: asName.trim(),
      unssDistrict: unssDistrict.trim(),
      adminCode: adminCode.trim() || 'EPS2025',
      teachers: teachersText.split('\n').map((t) => t.trim()).filter(Boolean),
    };

    storageService.saveConfig(newConfig);
    setConfigSuccess('Paramètres enregistrés avec succès !');
    setTimeout(() => setConfigSuccess(''), 3000);
    onRefresh();
  };

  const handleResetDemo = () => {
    if (window.confirm('Êtes-vous sûr de vouloir réinitialiser toutes les données de l\'AS aux valeurs de démonstration ?')) {
      storageService.resetToDemoData();
      onRefresh();
      alert('Données réinitialisées avec succès !');
    }
  };

  return (
    <div className="space-y-6">
      {/* Tab Switcher */}
      <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-sm flex flex-wrap gap-2">
        <button
          onClick={() => setActiveTab('announcements')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
            activeTab === 'announcements'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Bell className="w-4 h-4" /> Fil d'Annonces ({announcements.length})
        </button>

        <button
          onClick={() => setActiveTab('results')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
            activeTab === 'results'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Trophy className="w-4 h-4" /> Palmarès & Médaille ({results.length})
        </button>

        <button
          onClick={() => setActiveTab('config')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
            activeTab === 'config'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          ⚙️ Paramètres & Code AS
        </button>
      </div>

      {/* Announcements Manager */}
      {activeTab === 'announcements' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Gestion du Fil d'Actualité</h3>
              <p className="text-xs text-slate-500">Publiez les consignes, alertes météo ou résultats.</p>
            </div>
            <button
              onClick={() => setIsAnnModalOpen(true)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Publier une Annonce
            </button>
          </div>

          <div className="space-y-3">
            {announcements.map((ann) => (
              <div key={ann.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{ann.title}</span>
                    {ann.pinned && <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold rounded-md flex items-center gap-1"><Pin className="w-3 h-3" /> Épinglé</span>}
                    {ann.category === 'urgent' && <span className="px-2 py-0.5 bg-red-100 text-red-800 text-[10px] font-bold rounded-md">Urgent</span>}
                  </div>

                  <button
                    onClick={() => handleDeleteAnnouncement(ann.id)}
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg text-xs font-semibold"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-slate-700">{ann.content}</p>
                <p className="text-[11px] text-slate-400">Publié par {ann.author} le {ann.date}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Results Manager */}
      {activeTab === 'results' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Gestion du Palmarès</h3>
              <p className="text-xs text-slate-500">Ajoutez de nouveaux résultats de compétitions.</p>
            </div>
            <button
              onClick={() => setIsResModalOpen(true)}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Publier un Résultat
            </button>
          </div>

          <div className="space-y-3">
            {results.map((res) => (
              <div key={res.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 text-sm">{res.title}</span>
                    <span className="ml-2 font-bold text-amber-700 text-xs px-2 py-0.5 bg-amber-50 rounded-md">
                      {res.rank}
                    </span>
                  </div>

                  <button
                    onClick={() => handleDeleteResult(res.id)}
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg text-xs font-semibold"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-slate-700">{res.summary}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Config & Settings */}
      {activeTab === 'config' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
          <div>
            <h3 className="font-extrabold text-slate-900 text-base">Configuration Générale de l'AS</h3>
            <p className="text-xs text-slate-500">Nom de l'établissement, district UNSS, enseignants et mot de passe administrateur.</p>
          </div>

          {configSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {configSuccess}
            </div>
          )}

          <form onSubmit={handleSaveConfig} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nom de l'établissement *</label>
                <input
                  type="text"
                  required
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Nom de l'Association Sportive *</label>
                <input
                  type="text"
                  required
                  value={asName}
                  onChange={(e) => setAsName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">District UNSS *</label>
                <input
                  type="text"
                  required
                  value={unssDistrict}
                  onChange={(e) => setUnssDistrict(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Code Accès Admin EPS *</label>
                <input
                  type="text"
                  required
                  value={adminCode}
                  onChange={(e) => setAdminCode(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs font-bold focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Professeurs d'EPS Référents (1 par ligne)</label>
              <textarea
                rows={3}
                value={teachersText}
                onChange={(e) => setTeachersText(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md shadow-blue-200 transition-all flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" /> Enregistrer les Paramètres
              </button>

              <button
                type="button"
                onClick={handleResetDemo}
                className="w-full sm:w-auto px-5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-800 font-bold rounded-xl text-xs border border-rose-200 transition-all flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4 text-rose-600" /> Réinitialiser aux Données Démo
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal Publish Announcement */}
      {isAnnModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl relative space-y-4">
            <button
              onClick={() => setIsAnnModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-slate-900">Publier une Annonce AS</h3>

            <form onSubmit={handleSaveAnnouncement} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Titre de l'annonce *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Changement d'horaire..."
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Catégorie *</label>
                  <select
                    value={annCategory}
                    onChange={(e) => setAnnCategory(e.target.value as Announcement['category'])}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="info">Information Générale</option>
                    <option value="urgent">Alerte Urgente</option>
                    <option value="resultat">Résultat de Compétition</option>
                    <option value="meteo">Info Météo / Annulation</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Priorité *</label>
                  <select
                    value={annPriority}
                    onChange={(e) => setAnnPriority(e.target.value as Announcement['priority'])}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="normal">Normale</option>
                    <option value="high">Haute / Urgente</option>
                    <option value="low">Basse</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Auteur *</label>
                <input
                  type="text"
                  required
                  value={annAuthor}
                  onChange={(e) => setAnnAuthor(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Contenu du message *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Rédigez le texte de l'annonce..."
                  value={annContent}
                  onChange={(e) => setAnnContent(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="annPinned"
                  checked={annPinned}
                  onChange={(e) => setAnnPinned(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <label htmlFor="annPinned" className="font-bold text-slate-700 cursor-pointer">
                  Épingler en haut du fil d'actualité
                </label>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsAnnModalOpen(false)}
                  className="w-1/2 py-2 bg-slate-100 font-bold rounded-xl"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2 bg-blue-600 text-white font-bold rounded-xl"
                >
                  Publier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Publish Result */}
      {isResModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl relative space-y-4">
            <button
              onClick={() => setIsResModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-slate-900">Publier un Résultat au Palmarès</h3>

            <form onSubmit={handleSaveResult} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Titre de la compétition *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Championnat District Futsal"
                  value={resTitle}
                  onChange={(e) => setResTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Sport *</label>
                  <input
                    type="text"
                    required
                    value={resSport}
                    onChange={(e) => setResSport(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Rang / Médaille *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: 1ère Place 🏆"
                    value={resRank}
                    onChange={(e) => setResRank(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Date *</label>
                  <input
                    type="date"
                    required
                    value={resDate}
                    onChange={(e) => setResDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Niveau *</label>
                  <select
                    value={resLevel}
                    onChange={(e) => setResLevel(e.target.value as CompetitionResult['level'])}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="district">District</option>
                    <option value="departemental">Départemental</option>
                    <option value="academique">Académique</option>
                    <option value="national">National</option>
                    <option value="amicale">Amicale</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Résumé / Résultat *</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Victoire 14-11 en finale..."
                  value={resSummary}
                  onChange={(e) => setResSummary(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Participants (1 par ligne)</label>
                <textarea
                  rows={2}
                  placeholder="Lucas Lefebvre&#10;Sami Benali"
                  value={resParticipantsText}
                  onChange={(e) => setResParticipantsText(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsResModalOpen(false)}
                  className="w-1/2 py-2 bg-slate-100 font-bold rounded-xl"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2 bg-amber-600 text-white font-bold rounded-xl"
                >
                  Enregistrer Résultat
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
