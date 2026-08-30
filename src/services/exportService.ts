import { ASEvent, Registration, StudentStatsSummary } from '../types';

export const exportService = {
  /**
   * Export event registrations list to CSV file
   */
  exportEventRegistrationsCSV: (event: ASEvent, registrations: Registration[]) => {
    const headers = [
      'N°',
      'Nom',
      'Prénom',
      'Classe',
      'Catégorie',
      'Lieu Ramassage / RDV',
      'Téléphone Urgence',
      'Accord Parental',
      'Statut Inscription',
      'Émargement Presences',
      'Remarques Professeur',
      'Date Inscription',
    ];

    const rows = registrations.map((r, index) => [
      index + 1,
      `"${r.studentLastName.toUpperCase()}"`,
      `"${r.studentFirstName}"`,
      `"${r.studentClass}"`,
      `"${r.category}"`,
      `"${r.pickupLocation}"`,
      `"${r.emergencyPhone || ''}"`,
      r.parentConsent ? 'Oui' : 'Non',
      r.status === 'registered' ? 'Inscrit' : r.status === 'waitlist' ? 'Liste attente' : 'Annulé',
      r.attendanceStatus ? r.attendanceStatus.toUpperCase() : 'NON FAIT',
      `"${r.attendanceNote || ''}"`,
      new Date(r.registeredAt).toLocaleDateString('fr-FR'),
    ]);

    const csvContent = '\uFEFF' + [headers.join(';'), ...rows.map((row) => row.join(';'))].join('\n');
    downloadBlob(csvContent, `Emargement_AS_${event.title.replace(/[^a-zA-Z0-9]/g, '_')}_${event.date}.csv`, 'text/csv;charset=utf-8;');
  },

  /**
   * Export global student participation stats for end-of-year AS summary report
   */
  exportStudentStatsCSV: (stats: StudentStatsSummary[]) => {
    const headers = [
      'Élève (Nom & Prénom)',
      'Classe',
      'Catégorie',
      'Total Inscriptions',
      'Présences Effectives',
      'Absences',
      'Taux d\'Assiduité (%)',
      'Sports Pratiqués',
    ];

    const rows = stats.map((s) => [
      `"${s.fullName}"`,
      `"${s.studentClass}"`,
      `"${s.category}"`,
      s.totalRegistered,
      s.totalPresent,
      s.totalAbsent,
      `${s.presenceRate}%`,
      `"${s.sportsPracticed.join(', ')}"`,
    ]);

    const csvContent = '\uFEFF' + [headers.join(';'), ...rows.map((row) => row.join(';'))].join('\n');
    downloadBlob(csvContent, `Bilan_Annuel_AS_Participations_${new Date().getFullYear()}.csv`, 'text/csv;charset=utf-8;');
  },
};

function downloadBlob(content: string, filename: string, contentType: string) {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
