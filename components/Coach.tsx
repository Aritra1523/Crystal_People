// 'use client';
// import { useState } from 'react';
// import { api, SessionUser } from '@/lib/session';

// type Report = { overview: string; progress: string; strengths: string[]; improvements: string[]; recommendations: string[]; goals: string[] };

// export default function Coach({ user }: { user: SessionUser }) {
//   const [report, setReport] = useState<Report | null>(null);
//   const [count, setCount] = useState(0);
//   const [busy, setBusy] = useState(false);
//   const [error, setError] = useState('');

//   async function run() {
//     setBusy(true); setError('');
//     const res = await api(user, '/api/coach', { method: 'POST' });
//     const json = await res.json().catch(() => ({ error: 'Unexpected response.' }));
//     setBusy(false);
//     if (res.ok) { setReport(json.report); setCount(json.based_on); } else setError(json.error);
//   }

//   const Block = ({ title, items }: { title: string; items: string[] }) =>
//     items.length ? <div><h4>{title}</h4><ul>{items.map((t, i) => <li key={i}>{t}</li>)}</ul></div> : null;

//   return (
//     <section className="coach">
//       <div className="head">
//         <h3>Your performance coach</h3>
//         <button onClick={run} disabled={busy} className="primary">{busy ? 'Analyzing…' : report ? 'Refresh report' : 'Get my coaching report'}</button>
//       </div>
//       {!report && !error && <p className="muted">Get strengths, focus areas and goals for next month, based on your reviews and your manager's comments.</p>}
//       {error && <p className="error" role="alert">{error}</p>}
//       {report && (
//         <div className="report">
//           <p>{report.overview}</p>
//           <Block title="Your strengths" items={report.strengths} />
//           <Block title="Where to focus" items={report.improvements} />
//           <h4>Your progress</h4><p>{report.progress}</p>
//           <Block title="What you can do" items={report.recommendations} />
//           <Block title="Goals for next month" items={report.goals} />
//           <p className="muted small">Based on your last {count} review{count === 1 ? '' : 's'}. This is guidance, not an official rating.</p>
//         </div>
//       )}
//     </section>
//   );
// }

'use client';
import { useState } from 'react';
import { api, SessionUser } from '@/lib/session';

type Report = {
  overview: string;
  progress: string;
  strengths: string[];
  improvements: string[];
  recommendations: string[];
  goals: string[];
};

export default function Coach({ user }: { user: SessionUser }) {
  const [report, setReport] = useState<Report | null>(null);
  const [count, setCount] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function run() {
    setBusy(true);
    setError('');
    const res = await api(user, '/api/coach', { method: 'POST' });
    const json = await res.json().catch(() => ({ error: 'Unexpected response.' }));
    setBusy(false);
    if (res.ok) {
      setReport(json.report);
      setCount(json.based_on);
    } else setError(json.error);
  }

  const Block = ({ title, items }: { title: string; items: string[] }) =>
    items.length ? (
      <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <span className="h-1 w-5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" />
          <h4 className="text-xs font-bold uppercase tracking-[1.5px] text-slate-500">
            {title}
          </h4>
        </div>
        <ul className="space-y-2.5">
          {items.map((t, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm leading-6 text-slate-700">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    ) : null;

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 bg-gradient-to-r from-indigo-50/60 via-white to-violet-50/40 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-base font-bold tracking-tight text-slate-900">
              Your performance coach
            </h3>
            <p className="text-xs text-slate-500">
              Personalised insights powered by your reviews
            </p>
          </div>
        </div>

        <button
          onClick={run}
          disabled={busy}
          className="group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/30 hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:ring-offset-2 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:shadow-md"
        >
          {busy && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          )}
          {busy ? 'Analyzing…' : report ? 'Refresh report' : 'Get my coaching report'}
        </button>
      </div>

      {/* Body */}
      <div className="px-6 py-6">
        {!report && !error && (
          <div className="flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
            <span className="mt-0.5 text-indigo-500">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </span>
            <p className="text-sm leading-6 text-slate-600">
              Get strengths, focus areas and goals for next month, based on your
              reviews and your manager&apos;s comments.
            </p>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50/80 p-4 text-sm text-red-700 shadow-sm ring-1 ring-red-100"
          >
            <span className="mt-0.5 shrink-0 text-red-500">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                />
              </svg>
            </span>
            <span>{error}</span>
          </div>
        )}

        {report && (
          <div className="space-y-6">
            {/* Overview */}
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 p-5 text-white shadow-md shadow-indigo-500/20">
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border-[20px] border-white/10" />
              <p className="relative text-[10px] font-bold uppercase tracking-[2px] text-indigo-200/90">
                Overview
              </p>
              <p className="relative mt-2 text-sm leading-7 text-indigo-50">
                {report.overview}
              </p>
            </div>

            {/* Strengths + Improvements */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Block title="Your strengths" items={report.strengths} />
              <Block title="Where to focus" items={report.improvements} />
            </div>

            {/* Progress */}
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-5">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-1 w-5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500" />
                <h4 className="text-xs font-bold uppercase tracking-[1.5px] text-slate-500">
                  Your progress
                </h4>
              </div>
              <p className="text-sm leading-7 text-slate-700">{report.progress}</p>
            </div>

            {/* Recommendations + Goals */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Block title="What you can do" items={report.recommendations} />
              <Block title="Goals for next month" items={report.goals} />
            </div>

            {/* Disclaimer */}
            <p className="flex items-center gap-2 rounded-lg bg-slate-50 px-4 py-3 text-[11px] font-medium text-slate-400">
              <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Based on your last {count} review{count === 1 ? '' : 's'}. This is
              guidance, not an official rating.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}