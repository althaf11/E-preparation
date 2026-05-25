import React, { useState, useRef } from 'react';
import { Upload, FileSpreadsheet, X, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import Papa from 'papaparse';
import clsx from 'clsx';

const REQUIRED_COLUMNS = ['name', 'sector', 'subject', 'topic', 'difficulty', 'marks', 'timeLimit', 'question', 'optionA', 'optionB', 'optionC', 'optionD', 'answer'];

function validateRow(row, idx) {
  const errors = [];
  REQUIRED_COLUMNS.forEach(col => {
    if (!row[col] || String(row[col]).trim() === '') errors.push(`Missing "${col}"`);
  });
  if (row.difficulty && !['Easy', 'Medium', 'Hard'].includes(row.difficulty)) errors.push('Invalid difficulty');
  if (row.marks && isNaN(Number(row.marks))) errors.push('Marks must be a number');
  if (row.timeLimit && isNaN(Number(row.timeLimit))) errors.push('Time limit must be a number');
  return errors;
}

export default function FileUpload() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState([]);
  const [errors, setErrors] = useState({});
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null); // 'success' | 'error'
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  const handleFile = (f) => {
    if (!f) return;
    const ext = f.name.split('.').pop().toLowerCase();
    if (!['csv', 'xlsx', 'xls'].includes(ext)) {
      alert('Please upload a CSV or Excel file.');
      return;
    }
    setFile(f);
    setUploadStatus(null);

    Papa.parse(f, {
      header: true,
      skipEmptyLines: true,
      complete: ({ data }) => {
        setPreview(data.slice(0, 20));
        const errMap = {};
        data.forEach((row, i) => {
          const rowErrors = validateRow(row, i);
          if (rowErrors.length) errMap[i] = rowErrors;
        });
        setErrors(errMap);
      },
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const handleUpload = async () => {
    if (Object.keys(errors).length > 0) {
      alert('Fix validation errors before uploading.');
      return;
    }
    setUploading(true);
    await new Promise(r => setTimeout(r, 2000)); // Simulate upload
    setUploading(false);
    setUploadStatus('success');
  };

  const handleClear = () => {
    setFile(null);
    setPreview([]);
    setErrors({});
    setUploadStatus(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const columns = preview.length > 0 ? Object.keys(preview[0]) : [];
  const errorCount = Object.keys(errors).length;
  const validCount = preview.length - errorCount;

  return (
    <div className="space-y-6">
      {/* Drop Zone */}
      <div
        className={clsx(
          'relative border-2 border-dashed rounded-xl p-10 text-center transition-all duration-200 cursor-pointer',
          isDragging ? 'border-brand-500 bg-brand-600/10' : 'border-white/10 hover:border-brand-600/40 hover:bg-white/[0.02]'
        )}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".csv,.xlsx,.xls"
          className="hidden"
          onChange={e => handleFile(e.target.files[0])}
        />
        <div className="flex flex-col items-center gap-3">
          <div className={clsx(
            'w-14 h-14 rounded-2xl flex items-center justify-center transition-colors',
            isDragging ? 'bg-brand-600/30' : 'bg-white/5'
          )}>
            <Upload size={24} className={isDragging ? 'text-brand-400' : 'text-slate-400'} />
          </div>
          <div>
            <p className="font-semibold text-slate-200 mb-1">Drop your file here, or <span className="text-brand-400">browse</span></p>
            <p className="text-sm text-slate-500">Supports CSV, XLS, XLSX — max 10MB</p>
          </div>
          <div className="flex items-center gap-4 mt-1">
            {['CSV', 'XLS', 'XLSX'].map(t => (
              <span key={t} className="flex items-center gap-1.5 text-xs text-slate-500 bg-white/5 px-2.5 py-1 rounded-full border border-white/8">
                <FileSpreadsheet size={11} />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* File Info */}
      {file && (
        <div className="glass rounded-xl p-4 flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <FileSpreadsheet size={16} className="text-emerald-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">{file.name}</p>
              <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB · {preview.length} rows found</p>
            </div>
          </div>
          <button onClick={handleClear} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Validation Summary */}
      {preview.length > 0 && (
        <div className="flex items-center gap-3 animate-fade-in">
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2 text-sm text-emerald-400">
            <CheckCircle size={14} />
            {validCount} valid
          </div>
          {errorCount > 0 && (
            <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2 text-sm text-red-400">
              <AlertCircle size={14} />
              {errorCount} rows with errors
            </div>
          )}
          <div className="ml-auto text-xs text-slate-500 font-mono">
            Required: {REQUIRED_COLUMNS.slice(0, 5).join(', ')}, …
          </div>
        </div>
      )}

      {/* Preview Table */}
      {preview.length > 0 && (
        <div className="glass rounded-xl overflow-hidden animate-slide-up">
          <div className="px-5 py-3.5 border-b border-white/5 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-200">Preview — first {preview.length} rows</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left px-4 py-3 text-slate-600 font-mono uppercase tracking-wider">Row</th>
                  {columns.map(col => (
                    <th key={col} className="text-left px-4 py-3 text-slate-600 font-mono uppercase tracking-wider whitespace-nowrap">
                      {col}
                    </th>
                  ))}
                  <th className="text-left px-4 py-3 text-slate-600 font-mono uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {preview.map((row, i) => {
                  const rowErrors = errors[i];
                  return (
                    <tr key={i} className={clsx('border-b border-white/[0.04]', rowErrors ? 'bg-red-500/5' : '')}>
                      <td className="px-4 py-2.5 text-slate-600 font-mono">{i + 1}</td>
                      {columns.map(col => (
                        <td key={col} className="px-4 py-2.5 text-slate-300 max-w-[120px] truncate" title={row[col]}>
                          {row[col] || <span className="text-red-500/70 italic">empty</span>}
                        </td>
                      ))}
                      <td className="px-4 py-2.5">
                        {rowErrors ? (
                          <span className="text-red-400 flex items-center gap-1">
                            <AlertCircle size={11} />
                            {rowErrors.length} error{rowErrors.length > 1 ? 's' : ''}
                          </span>
                        ) : (
                          <span className="text-emerald-400 flex items-center gap-1">
                            <CheckCircle size={11} />
                            OK
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Upload Button */}
      {preview.length > 0 && (
        <div className="flex items-center justify-between pt-2">
          {uploadStatus === 'success' && (
            <div className="flex items-center gap-2 text-emerald-400 text-sm">
              <CheckCircle size={16} />
              <span>Upload successful! {validCount} tests imported.</span>
            </div>
          )}
          {uploadStatus !== 'success' && <div />}
          <button
            onClick={handleUpload}
            disabled={uploading || errorCount > 0}
            className={clsx(
              'flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all',
              'bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-600/20',
              'disabled:opacity-40 disabled:cursor-not-allowed'
            )}
          >
            {uploading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload size={16} />
                Upload {validCount} Records
              </>
            )}
          </button>
        </div>
      )}

      {/* CSV Template */}
      <div className="glass rounded-xl p-4 animate-fade-in">
        <h4 className="text-sm font-semibold text-slate-300 mb-2">CSV Template Format</h4>
        <div className="overflow-x-auto">
          <code className="text-xs text-slate-500 font-mono whitespace-nowrap block">
            {REQUIRED_COLUMNS.join(', ')}
          </code>
        </div>
        <p className="text-xs text-slate-600 mt-2">difficulty: Easy | Medium | Hard · answer: A | B | C | D</p>
      </div>
    </div>
  );
}
