import { jsPDF } from 'jspdf';
import { ASEvent, Registration, ASConfig } from '../types';

export const pdfService = {
  /**
   * Generates a printable attendance sheet PDF for field / bus usage
   */
  generateAttendanceSheetPDF: (event: ASEvent, registrations: Registration[], config: ASConfig) => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 15;

    // Header styling
    doc.setFillColor(30, 64, 175); // Royal Blue #1e40af
    doc.rect(0, 0, pageWidth, 28, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(config.asName.toUpperCase(), 14, y);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`${config.schoolName} - ${config.unssDistrict}`, 14, y + 6);
    doc.text(`FEUILLE D'ÉMARGEMENT TERRAIN / BUS`, pageWidth - 14, y + 6, { align: 'right' });

    y = 36;
    doc.setTextColor(15, 23, 42); // slate-900

    // Event Info Box
    doc.setFillColor(241, 245, 249); // slate-100
    doc.setDrawColor(203, 213, 225); // slate-300
    doc.roundedRect(14, y, pageWidth - 28, 30, 3, 3, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text(`Événement : ${event.title}`, 18, y + 8);

    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(`Sport : ${event.sport} | Date : ${event.date} | Horaires : ${event.startTime} - ${event.endTime}`, 18, y + 15);
    doc.text(`Lieu : ${event.location} | Transport : ${event.transportType.toUpperCase()}`, 18, y + 21);
    doc.text(`Professeur responsable : ${event.responsibleTeacher} | Jauge : ${registrations.length}/${event.maxSeats} inscrits`, 18, y + 26);

    y += 38;

    // Table Header
    doc.setFillColor(30, 64, 175);
    doc.rect(14, y, pageWidth - 28, 8, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);

    doc.text('N°', 16, y + 5.5);
    doc.text('Élève (Nom & Prénom)', 26, y + 5.5);
    doc.text('Classe', 82, y + 5.5);
    doc.text('Cat.', 100, y + 5.5);
    doc.text('Transport / RDV', 115, y + 5.5);
    doc.text('Urgence', 155, y + 5.5);
    doc.text('Statut / Émargement', 178, y + 5.5);

    y += 8;
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);

    if (registrations.length === 0) {
      doc.text('Aucun élève inscrit pour le moment.', 16, y + 8);
      y += 12;
    } else {
      registrations.forEach((reg, index) => {
        if (y > 265) {
          doc.addPage();
          y = 15;
          // Re-draw simple header for next page
          doc.setFillColor(30, 64, 175);
          doc.rect(14, y, pageWidth - 28, 8, 'F');
          doc.setTextColor(255, 255, 255);
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9);
          doc.text('N°', 16, y + 5.5);
          doc.text('Élève (Nom & Prénom)', 26, y + 5.5);
          doc.text('Classe', 82, y + 5.5);
          doc.text('Cat.', 100, y + 5.5);
          doc.text('Transport / RDV', 115, y + 5.5);
          doc.text('Urgence', 155, y + 5.5);
          doc.text('Statut / Émargement', 178, y + 5.5);
          y += 8;
          doc.setTextColor(15, 23, 42);
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(8.5);
        }

        // Zebra background row
        if (index % 2 === 1) {
          doc.setFillColor(248, 250, 252);
          doc.rect(14, y, pageWidth - 28, 7, 'F');
        }

        doc.setDrawColor(226, 232, 240);
        doc.line(14, y + 7, pageWidth - 14, y + 7);

        const fullName = `${reg.studentLastName.toUpperCase()} ${reg.studentFirstName}`;
        const statusText = reg.attendanceStatus
          ? reg.attendanceStatus.toUpperCase()
          : '[  ] Présent';

        doc.text(`${index + 1}`, 16, y + 5);
        doc.text(fullName.substring(0, 26), 26, y + 5);
        doc.text(reg.studentClass, 82, y + 5);
        doc.text(reg.category, 100, y + 5);
        doc.text(reg.pickupLocation.substring(0, 22), 115, y + 5);
        doc.text(reg.emergencyPhone || '-', 155, y + 5);
        doc.text(statusText, 178, y + 5);

        y += 7;
      });
    }

    y += 10;
    if (y < 265) {
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(`Document généré le ${new Date().toLocaleDateString('fr-FR')} à ${new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`, 14, y);
      doc.text(`Signature du professeur responsable : _______________________`, pageWidth - 14, y, { align: 'right' });
    }

    doc.save(`Feuille_Emargement_${event.title.replace(/[^a-zA-Z0-9]/g, '_')}_${event.date}.pdf`);
  },

  /**
   * Generates a fillable/printable AS registration form PDF
   */
  generateRegistrationFormPDF: (config: ASConfig) => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = doc.internal.pageSize.getWidth();

    // Header
    doc.setFillColor(30, 64, 175);
    doc.rect(0, 0, pageWidth, 30, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(`FORMULAIRE D'ADHÉSION A L'ASSOCIATION SPORTIVE`, 14, 15);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`${config.schoolName} - Licence UNSS Scolaire`, 14, 22);

    let y = 40;
    doc.setTextColor(15, 23, 42);

    // Section 1: Élève
    doc.setFillColor(226, 232, 240);
    doc.rect(14, y, pageWidth - 28, 7, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('1. INFORMATIONS SUR L\'ÉLÈVE', 18, y + 5);

    y += 12;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.text('Nom de l\'élève : __________________________   Prénom : __________________________', 18, y);
    y += 8;
    doc.text('Date de naissance : ____ / ____ / ________   Classe : _________   Sexe : [  ] F  [  ] M', 18, y);
    y += 8;
    doc.text('Catégorie UNSS : [  ] Benjamin(e)  [  ] Minime  [  ] Cadet(te)  [  ] Junior', 18, y);

    y += 15;
    // Section 2: Parents
    doc.setFillColor(226, 232, 240);
    doc.rect(14, y, pageWidth - 28, 7, 'F');
    doc.setFont('helvetica', 'bold');
    doc.text('2. RESPONSABLE LÉGAL & CONTACTS URGENTS', 18, y + 5);

    y += 12;
    doc.setFont('helvetica', 'normal');
    doc.text('Nom & Prénom du responsable : __________________________________________________', 18, y);
    y += 8;
    doc.text('Adresse postale : ________________________________________________________________', 18, y);
    y += 8;
    doc.text('Téléphone Portable (Urgence 1) : ___________________  Téléphone 2 : ___________________', 18, y);
    y += 8;
    doc.text('Adresse email : __________________________________________________________________', 18, y);

    y += 15;
    // Section 3: Autorisation
    doc.setFillColor(226, 232, 240);
    doc.rect(14, y, pageWidth - 28, 7, 'F');
    doc.setFont('helvetica', 'bold');
    doc.text('3. AUTORISATIONS PARENTALES & DROIT A L\'IMAGE', 18, y + 5);

    y += 12;
    doc.setFont('helvetica', 'normal');
    doc.text('[ X ] J\'autorise mon enfant à participer aux activités et rencontres organisées par l\'AS le mercredi.', 18, y);
    y += 7;
    doc.text('[ X ] J\'autorise les professeurs de l\'AS à prendre les mesures médicales d\'urgence en cas de besoin.', 18, y);
    y += 7;
    doc.text('[  ] J\'autorise la publication des photos d\'équipe / podiums sur les supports d\'information de l\'AS.', 18, y);

    y += 20;
    doc.text('Fait à : ______________________  le : ____ / ____ / 2025', 18, y);
    y += 12;
    doc.text('Signature du responsable légal :', 18, y);
    doc.text('Signature de l\'élève :', pageWidth - 80, y);

    doc.save(`Fiche_Adhesion_AS_${config.schoolName.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`);
  },
};
