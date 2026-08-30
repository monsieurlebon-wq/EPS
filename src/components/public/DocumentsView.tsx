import React from 'react';
import { ASDocument, ASConfig } from '../../types';
import { pdfService } from '../../services/pdfService';
import { FileText, Download, ShieldCheck, FileCheck, Info } from 'lucide-react';

interface DocumentsViewProps {
  documents: ASDocument[];
  config: ASConfig;
}

export const DocumentsView: React.FC<DocumentsViewProps> = ({ documents, config }) => {
  const handleDownloadForm = () => {
    pdfService.generateRegistrationFormPDF(config);
  };

  const getDocIcon = (category: ASDocument['category']) => {
    switch (category) {
      case 'inscription':
        return <FileCheck className="w-6 h-6 text-blue-600" />;
      case 'autorisation':
        return <ShieldCheck className="w-6 h-6 text-emerald-600" />;
      case 'sante':
        return <FileText className="w-6 h-6 text-rose-600" />;
      default:
        return <FileText className="w-6 h-6 text-indigo-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-3xl p-6 shadow-md space-y-3">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl">
            <FileText className="w-7 h-7 text-blue-200" />
          </div>
          <div>
            <h2 className="text-xl font-black">Documents & Fiches Administratives AS</h2>
            <p className="text-xs text-blue-200 mt-0.5">
              Téléchargez les autorisations parentales, fiches d'inscription et charte de l'Association Sportive.
            </p>
          </div>
        </div>
      </div>

      {/* Featured PDF Generator Button */}
      <div className="bg-white rounded-2xl p-5 border-2 border-blue-200 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl font-black text-lg shrink-0">
            📄 PDF
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Générer la Fiche d'Adhésion AS Complète</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Fiche officielle prête à imprimer avec coordonnées des parents et autorisations de transport.
            </p>
          </div>
        </div>

        <button
          onClick={handleDownloadForm}
          className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md shadow-blue-200 transition-all flex items-center justify-center gap-2 shrink-0"
        >
          <Download className="w-4 h-4" /> Imprimer / Télécharger PDF
        </button>
      </div>

      {/* Documents List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm transition-all hover:shadow-md flex flex-col justify-between space-y-4"
          >
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 shrink-0">
                {getDocIcon(doc.category)}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md">
                    {doc.category}
                  </span>
                  <span className="text-[11px] text-slate-400">Mis à jour : {doc.updatedAt}</span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm leading-snug">{doc.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{doc.description}</p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <Info className="w-3.5 h-3.5" /> Format PDF Officiel
              </span>

              <button
                onClick={handleDownloadForm}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs transition-all flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Télécharger
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
