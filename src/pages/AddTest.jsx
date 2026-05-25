import React, { useState } from 'react';
import { Plus, Trash2, ChevronDown, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { sectors, subjects, difficulties, categories } from '../data/dummy';
import clsx from 'clsx';

const defaultQuestion = () => ({
  id: Date.now() + Math.random(),
  question: '',
  optionA: '',
  optionB: '',
  optionC: '',
  optionD: '',
  answer: 'A',
  explanation: '',
});

const defaultForm = {
  title: '',
  sector: '',
  subject: '',
  topic: '',
  category: '',
  difficulty: '',
  marks: '',
  timeLimit: '',
};

function SelectField({ label, value, onChange, options, placeholder, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-brand-600/60 transition-colors appearance-none pr-8"
        >
          <option value="" className="bg-[#14161e] text-slate-400">{placeholder}</option>
          {options.map(o => <option key={o} value={o} className="bg-[#14161e]">{o}</option>)}
        </select>
        <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
      </div>
    </div>
  );
}

function InputField({ label, value, onChange, placeholder, type = 'text', required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-slate-200 placeholder-slate-600 outline-none focus:border-brand-600/60 transition-colors"
      />
    </div>
  );
}

export default function AddTest() {
  const [form, setForm] = useState(defaultForm);
  const [questions, setQuestions] = useState([defaultQuestion()]);
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const setField = (k) => (v) => setForm(f => ({ ...f, [k]: v }));

  const setQuestion = (id, key, value) =>
    setQuestions(qs => qs.map(q => q.id === id ? { ...q, [key]: value } : q));

  const addQuestion = () => setQuestions(qs => [...qs, defaultQuestion()]);
  const removeQuestion = (id) => setQuestions(qs => qs.filter(q => q.id !== id));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1800));
    setSubmitting(false);
    setSubmitStatus('success');
    setTimeout(() => {
      setForm(defaultForm);
      setQuestions([defaultQuestion()]);
      setSubmitStatus(null);
    }, 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Success Banner */}
      {submitStatus === 'success' && (
        <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-4 py-3 animate-fade-in">
          <CheckCircle size={16} className="text-emerald-400 flex-shrink-0" />
          <span className="text-sm text-emerald-300">Test created successfully! Redirecting...</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Test Details */}
        <div className="glass rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1 h-4 rounded-full bg-brand-500" />
            <h2 className="text-sm font-semibold text-slate-200">Test Details</h2>
          </div>

          <InputField
            label="Test Title"
            value={form.title}
            onChange={setField('title')}
            placeholder="e.g. GATE CSE Full Mock 2024"
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SelectField label="Sector" value={form.sector} onChange={setField('sector')} options={sectors} placeholder="Select sector" required />
            <SelectField label="Subject" value={form.subject} onChange={setField('subject')} options={subjects} placeholder="Select subject" required />
            <InputField label="Topic" value={form.topic} onChange={setField('topic')} placeholder="e.g. Data Structures" required />
            <SelectField label="Category" value={form.category} onChange={setField('category')} options={categories} placeholder="Select category" required />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <SelectField label="Difficulty" value={form.difficulty} onChange={setField('difficulty')} options={difficulties} placeholder="Select level" required />
            <InputField label="Marks per Question" value={form.marks} onChange={setField('marks')} placeholder="e.g. 2" type="number" required />
            <InputField label="Time Limit (min)" value={form.timeLimit} onChange={setField('timeLimit')} placeholder="e.g. 60" type="number" required />
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1 h-4 rounded-full bg-purple-500" />
              <h2 className="text-sm font-semibold text-slate-200">Questions</h2>
              <span className="text-xs font-mono text-slate-500 bg-white/5 px-2 py-0.5 rounded-full">{questions.length}</span>
            </div>
            <button
              type="button"
              onClick={addQuestion}
              className="flex items-center gap-2 text-sm text-brand-400 hover:text-brand-300 transition-colors"
            >
              <Plus size={14} />
              Add Question
            </button>
          </div>

          {questions.map((q, idx) => (
            <div key={q.id} className="glass rounded-xl p-5 space-y-4 animate-slide-up" style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'both' }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-brand-600/20 border border-brand-600/30 text-brand-400 text-xs font-mono font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-sm font-medium text-slate-300">Question {idx + 1}</span>
                </div>
                {questions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeQuestion(q.id)}
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
                  >
                    <Trash2 size={13} />
                  </button>
                )}
              </div>

              {/* Question Text */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Question<span className="text-red-400 ml-0.5">*</span></label>
                <textarea
                  value={q.question}
                  onChange={e => setQuestion(q.id, 'question', e.target.value)}
                  placeholder="Enter the question text..."
                  rows={2}
                  className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-slate-200 placeholder-slate-600 outline-none focus:border-brand-600/60 transition-colors resize-none"
                />
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {['A', 'B', 'C', 'D'].map(opt => (
                  <div key={opt} className="flex items-center gap-2">
                    <span className={clsx(
                      'w-6 h-6 rounded flex items-center justify-center text-xs font-bold flex-shrink-0',
                      q.answer === opt ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-white/5 text-slate-500 border border-white/8'
                    )}>
                      {opt}
                    </span>
                    <input
                      type="text"
                      value={q[`option${opt}`]}
                      onChange={e => setQuestion(q.id, `option${opt}`, e.target.value)}
                      placeholder={`Option ${opt}`}
                      className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-600 outline-none focus:border-brand-600/60 transition-colors"
                    />
                  </div>
                ))}
              </div>

              {/* Answer + Explanation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Correct Answer<span className="text-red-400 ml-0.5">*</span></label>
                  <div className="flex gap-2">
                    {['A', 'B', 'C', 'D'].map(opt => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setQuestion(q.id, 'answer', opt)}
                        className={clsx(
                          'flex-1 py-2 rounded-lg text-sm font-bold transition-all border',
                          q.answer === opt
                            ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                            : 'bg-white/5 text-slate-500 border-white/10 hover:border-white/20'
                        )}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Explanation</label>
                  <textarea
                    value={q.explanation}
                    onChange={e => setQuestion(q.id, 'explanation', e.target.value)}
                    placeholder="Why is this the correct answer?"
                    rows={2}
                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-600 outline-none focus:border-brand-600/60 transition-colors resize-none"
                  />
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addQuestion}
            className="w-full py-3 rounded-xl border-2 border-dashed border-white/10 hover:border-brand-600/40 text-slate-500 hover:text-brand-400 text-sm transition-all flex items-center justify-center gap-2"
          >
            <Plus size={15} />
            Add Another Question
          </button>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-slate-500">{questions.length} question{questions.length !== 1 ? 's' : ''} · {questions.length * (Number(form.marks) || 0)} total marks</p>
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold transition-all shadow-lg shadow-brand-600/20 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <><Loader2 size={16} className="animate-spin" />Creating Test...</>
            ) : (
              <><CheckCircle size={16} />Create Test</>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
