import React from 'react';
import FileUpload from '../components/FileUpload';
import { HelpCircle, Download } from 'lucide-react';

export default function Upload() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Info Banner */}
      <div className="glass rounded-xl p-4 flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-brand-600/20 flex items-center justify-center flex-shrink-0 mt-0.5">
          <HelpCircle size={15} className="text-brand-400" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-200 mb-1">How Bulk Upload Works</p>
          <p className="text-xs text-slate-500 leading-relaxed">
            Upload a CSV or Excel file with your test questions. The file must contain all required columns.
            The system will validate each row and show a preview before you confirm the upload.
            Download the template below to get started.
          </p>
          <button className="mt-2 flex items-center gap-1.5 text-xs text-brand-400 hover:text-brand-300 transition-colors">
            <Download size={12} />
            Download CSV Template
          </button>
        </div>
      </div>

      {/* File Upload */}
      <FileUpload />
    </div>
  );
}
