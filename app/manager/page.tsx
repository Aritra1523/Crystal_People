// 'use client';
// import { useCallback, useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { EMPLOYEES } from '@/lib/employees';
// import { api, monthLabel, useUser } from '@/lib/session';

// type Review = { month: string; output_quality: number; attendance: number; teamwork: number; comment: string };
// const DIMS = [['output_quality', 'Output quality'], ['attendance', 'Attendance'], ['teamwork', 'Teamwork']] as const;

// export default function Manager() {
//   const user = useUser('manager');
//   const router = useRouter();
//   const [employeeId, setEmployeeId] = useState(EMPLOYEES[0].id);
//   const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
//   const [scores, setScores] = useState<Record<string, number>>({ output_quality: 0, attendance: 0, teamwork: 0 });
//   const [notes, setNotes] = useState('');
//   const [comment, setComment] = useState('');
//   const [history, setHistory] = useState<Review[]>([]);
//   const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
//   const [drafting, setDrafting] = useState(false);
//   const [saving, setSaving] = useState(false);

//   const load = useCallback(async () => {
//     if (!user) return;
//     const res = await api(user, `/api/reviews?employeeId=${employeeId}`);
//     const json = await res.json();
//     setHistory(res.ok ? json.reviews : []);
//   }, [user, employeeId]);
//   useEffect(() => { load(); }, [load]);

//   const complete = Object.values(scores).every((s) => s > 0);
//   const reset = () => { setScores({ output_quality: 0, attendance: 0, teamwork: 0 }); setNotes(''); setComment(''); };

//   async function draft() {
//     if (!user) return;
//     setDrafting(true); setMsg(null);
//     const res = await api(user, '/api/draft', { method: 'POST', body: JSON.stringify({ employee_id: employeeId, month, ...scores, notes }) });
//     const json = await res.json();
//     setDrafting(false);
//     if (res.ok) setComment(json.comment); else setMsg({ ok: false, text: json.error });
//   }

//   async function save() {
//     if (!user) return;
//     setSaving(true); setMsg(null);
//     const res = await api(user, '/api/reviews', { method: 'POST', body: JSON.stringify({ employee_id: employeeId, month, ...scores, comment }) });
//     const json = await res.json();
//     setSaving(false);
//     if (res.ok) { setMsg({ ok: true, text: `Saved review for ${EMPLOYEES.find((e) => e.id === employeeId)!.name}, ${monthLabel(month)}.` }); reset(); load(); }
//     else setMsg({ ok: false, text: json.error });
//   }

//   if (!user) return null;
//   return (
//     <div className="page">
//       <header className="bar">
//         <strong>Crystal People</strong>
//         <span>{user.name} · Manager <button className="link" onClick={() => { sessionStorage.clear(); router.push('/'); }}>Sign out</button></span>
//       </header>
//       <main className="split">
//         <section className="panel">
//           <h2>Write a review</h2>
//           <div className="row">
//             <label>Employee
//               <select value={employeeId} onChange={(e) => { setEmployeeId(e.target.value); setMsg(null); }}>
//                 {EMPLOYEES.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
//               </select>
//             </label>
//             <label>Month<input type="month" value={month} onChange={(e) => setMonth(e.target.value)} /></label>
//           </div>
//           {DIMS.map(([key, label]) => (
//             <fieldset key={key}>
//               <legend>{label}</legend>
//               <div className="scale">
//                 {[1, 2, 3, 4, 5].map((n) => (
//                   <button key={n} type="button" aria-pressed={scores[key] === n} className={scores[key] === n ? 'on' : ''} onClick={() => setScores({ ...scores, [key]: n })}>{n}</button>
//                 ))}
//               </div>
//             </fieldset>
//           ))}
//           <label>Rough notes <span className="muted">(optional, the AI uses these)</span>
//             <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. shipped the cold-room audit early, late twice, helped onboard Dev" />
//           </label>
//           <button type="button" onClick={draft} disabled={!complete || drafting}>{drafting ? 'Drafting…' : 'Draft comment with AI'}</button>
//           {!complete && <p className="muted small">Score all three areas to enable drafting.</p>}
//           <label>Comment <span className="muted">(you review and edit before saving)</span>
//             <textarea rows={6} value={comment} onChange={(e) => setComment(e.target.value)} />
//           </label>
//           {msg && <p className={msg.ok ? 'ok' : 'error'} role="status">{msg.text}</p>}
//           <button className="primary" onClick={save} disabled={!complete || !comment.trim() || saving}>{saving ? 'Saving…' : 'Save review'}</button>
//         </section>

//         <aside className="panel">
//           <h2>Past reviews</h2>
//           {history.length === 0 && <p className="muted">No reviews yet for this employee. Yours will be the first.</p>}
//           {history.map((r) => (
//             <article key={r.month} className="mini">
//               <h3>{monthLabel(r.month)}</h3>
//               <p className="muted small">Output {r.output_quality} · Attendance {r.attendance} · Teamwork {r.teamwork}</p>
//               <p>{r.comment}</p>
//             </article>
//           ))}
//         </aside>
//       </main>
//     </div>
//   );
// }



'use client';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { EMPLOYEES } from '@/lib/employees';
import { api, monthLabel, useUser } from '@/lib/session';

type Review = { month: string; output_quality: number; attendance: number; teamwork: number; comment: string };
const DIMS = [['output_quality', 'Output quality'], ['attendance', 'Attendance'], ['teamwork', 'Teamwork']] as const;

export default function Manager() {
  const user = useUser('manager');
  const router = useRouter();
  const [employeeId, setEmployeeId] = useState(EMPLOYEES[0].id);
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [scores, setScores] = useState<Record<string, number>>({ output_quality: 0, attendance: 0, teamwork: 0 });
  const [notes, setNotes] = useState('');
  const [comment, setComment] = useState('');
  const [history, setHistory] = useState<Review[]>([]);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [drafting, setDrafting] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    if (!user) return;
    const res = await api(user, `/api/reviews?employeeId=${employeeId}`);
    const json = await res.json();
    setHistory(res.ok ? json.reviews : []);
  }, [user, employeeId]);
  useEffect(() => { load(); }, [load]);

  const complete = Object.values(scores).every((s) => s > 0);
  const reset = () => { setScores({ output_quality: 0, attendance: 0, teamwork: 0 }); setNotes(''); setComment(''); };

  async function draft() {
    if (!user) return;
    setDrafting(true); setMsg(null);
    const res = await api(user, '/api/draft', { method: 'POST', body: JSON.stringify({ employee_id: employeeId, month, ...scores, notes }) });
    const json = await res.json();
    setDrafting(false);
    if (res.ok) setComment(json.comment); else setMsg({ ok: false, text: json.error });
  }

  async function save() {
    if (!user) return;
    setSaving(true); setMsg(null);
    const res = await api(user, '/api/reviews', { method: 'POST', body: JSON.stringify({ employee_id: employeeId, month, ...scores, comment }) });
    const json = await res.json();
    setSaving(false);
    if (res.ok) { setMsg({ ok: true, text: `Saved review for ${EMPLOYEES.find((e) => e.id === employeeId)!.name}, ${monthLabel(month)}.` }); reset(); load(); }
    else setMsg({ ok: false, text: json.error });
  }

  if (!user) return null;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#070b1a] text-slate-200 antialiased">
      <style>{`
        @keyframes aurora {
          0%,100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(6%, -4%) scale(1.15); }
          66% { transform: translate(-5%, 5%) scale(0.95); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shine {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes ringPulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(99,102,241,.45); }
          50% { box-shadow: 0 0 0 12px rgba(99,102,241,0); }
        }
        .anim-up { animation: slideUp .6s cubic-bezier(.2,.8,.2,1) both; }
        .glass { background: rgba(255,255,255,.04); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,.08); }
        .glass-strong { background: rgba(15,23,42,.7); backdrop-filter: blur(24px); border: 1px solid rgba(255,255,255,.1); }
      `}</style>

      {/* Aurora background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[38rem] w-[38rem] animate-[aurora_20s_ease-in-out_infinite] rounded-full bg-indigo-600/25 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 h-[38rem] w-[38rem] animate-[aurora_26s_ease-in-out_infinite_reverse] rounded-full bg-violet-600/25 blur-[120px]" />
        <div className="absolute left-1/3 top-1/3 h-[28rem] w-[28rem] animate-[aurora_32s_ease-in-out_infinite] rounded-full bg-fuchsia-500/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white shadow-lg shadow-indigo-500/40 animate-[ringPulse_3s_ease-in-out_infinite]">
              CP
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
            </div>
            <div>
              <strong className="block bg-gradient-to-r from-white via-indigo-200 to-violet-200 bg-clip-text text-sm font-bold tracking-tight text-transparent">
                Crystal People
              </strong>
              <span className="text-[10px] font-bold uppercase tracking-[2px] text-slate-500">
                Manager Portal
              </span>
            </div>
          </div>

          <span className="flex items-center gap-3">
            <span className="hidden items-center gap-2.5 rounded-full border border-white/10 bg-white/5 py-1.5 pl-1.5 pr-4 sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white">
                {user.name?.charAt(0).toUpperCase()}
              </span>
              <span>
                <span className="block text-sm font-semibold text-white">{user.name}</span>
                <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">Manager</span>
              </span>
            </span>
            <button
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-300 transition-all duration-200 hover:border-red-400/40 hover:bg-red-500/10 hover:text-red-300 hover:shadow-lg hover:shadow-red-500/10 focus:outline-none focus:ring-2 focus:ring-red-400/40 active:scale-[0.97]"
              onClick={() => { sessionStorage.clear(); router.push('/'); }}
            >
              Sign out
            </button>
          </span>
        </div>
      </header>

      <main className="relative mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 py-8 sm:px-8 lg:grid-cols-[1fr_400px]">
        {/* Form panel */}
        <section className="anim-up glass-strong relative overflow-hidden rounded-3xl p-6 shadow-2xl shadow-indigo-500/10 sm:p-8">
          {/* corner glow */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent" />

          <div className="relative mb-7">
            <p className="text-[10px] font-bold tracking-[2.5px] text-indigo-400">
              PERFORMANCE REVIEW
            </p>
            <h2 className="mt-2 bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
              Write a review
            </h2>
            <p className="mt-2 max-w-md text-sm text-slate-400">
              Score the three areas, add rough notes, and let AI draft the comment.
            </p>
          </div>

          {/* Employee + Month */}
          <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[1.5px] text-slate-400">
                Employee
              </span>
              <select
                value={employeeId}
                onChange={(e) => { setEmployeeId(e.target.value); setMsg(null); }}
                className="block w-full cursor-pointer appearance-none rounded-xl border border-white/10 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-white shadow-inner outline-none transition-all duration-200 hover:border-white/20 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-500/20"
              >
                {EMPLOYEES.map((e) => (
                  <option key={e.id} value={e.id}>{e.name}</option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[1.5px] text-slate-400">
                Month
              </span>
              <input
                type="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="block w-full rounded-xl border border-white/10 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-white shadow-inner outline-none transition-all duration-200 hover:border-white/20 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-500/20 [color-scheme:dark]"
              />
            </label>
          </div>

          {/* DIMS */}
          <div className="relative mt-6 space-y-4">
            {DIMS.map(([key, label]) => (
              <fieldset
                key={key}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors duration-300 hover:border-indigo-400/30"
              >
                <legend className="px-1 text-[10px] font-bold uppercase tracking-[1.5px] text-slate-400">
                  {label}
                </legend>
                <div className="mt-2 flex flex-wrap gap-2.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      aria-pressed={scores[key] === n}
                      className={`relative h-12 w-12 overflow-hidden rounded-xl border text-sm font-bold transition-all duration-200 active:scale-95 ${
                        scores[key] === n
                          ? 'border-transparent bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/40'
                          : 'border-white/10 bg-white/5 text-slate-400 hover:-translate-y-0.5 hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10'
                      }`}
                      onClick={() => setScores({ ...scores, [key]: n })}
                    >
                      {scores[key] === n && (
                        <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,.35)_50%,transparent_70%)] bg-[length:200%_100%] animate-[shine_2s_linear_infinite]" />
                      )}
                      <span className="relative">{n}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>

          {/* Notes */}
          <label className="relative mt-6 block">
            <span className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[1.5px] text-slate-400">
              Rough notes
              <span className="font-normal normal-case tracking-normal text-slate-500">(optional, the AI uses these)</span>
            </span>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. shipped the cold-room audit early, late twice, helped onboard Dev"
              className="block w-full resize-y rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-white shadow-inner outline-none transition-all duration-200 placeholder:text-slate-500 hover:border-white/20 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-500/20"
            />
          </label>

          <button
            type="button"
            onClick={draft}
            disabled={!complete || drafting}
            className="group/draft relative mt-4 inline-flex items-center gap-2 overflow-hidden rounded-xl border border-indigo-400/30 bg-indigo-500/10 px-4 py-2.5 text-sm font-semibold text-indigo-200 transition-all duration-200 hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:shadow-lg hover:shadow-indigo-500/20 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-indigo-500/10 disabled:hover:shadow-none"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover/draft:translate-x-full" />
            {drafting && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-indigo-300/40 border-t-indigo-300" />
            )}
            <span className="relative">{drafting ? 'Drafting…' : 'Draft comment with AI'}</span>
          </button>
          {!complete && (
            <p className="mt-2 text-xs text-slate-500">
              Score all three areas to enable drafting.
            </p>
          )}

          {/* Comment */}
          <label className="relative mt-6 block">
            <span className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[1.5px] text-slate-400">
              Comment
              <span className="font-normal normal-case tracking-normal text-slate-500">(you review and edit before saving)</span>
            </span>
            <textarea
              rows={6}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="block w-full resize-y rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm leading-7 text-white shadow-inner outline-none transition-all duration-200 hover:border-white/20 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-500/20"
            />
          </label>

          {/* Message */}
          {msg && (
            <p
              role="status"
              className={`anim-up mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm shadow-lg ${
                msg.ok
                  ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300 shadow-emerald-500/10'
                  : 'border-red-400/30 bg-red-500/10 text-red-300 shadow-red-500/10'
              }`}
            >
              <span className="mt-0.5">
                {msg.ok ? (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                  </svg>
                )}
              </span>
              <span>{msg.text}</span>
            </p>
          )}

          <button
            className="group/save relative mt-5 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-500 bg-[length:200%_100%] px-5 py-3.5 text-sm font-bold text-white shadow-xl shadow-indigo-500/30 transition-all duration-300 hover:bg-[position:100%_0] hover:shadow-2xl hover:shadow-violet-500/40 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[position:0_0]"
            onClick={save}
            disabled={!complete || !comment.trim() || saving}
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover/save:translate-x-full" />
            {saving && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            )}
            <span className="relative">{saving ? 'Saving…' : 'Save review'}</span>
          </button>
        </section>

        {/* History panel */}
        <aside className="anim-up glass-strong relative overflow-hidden rounded-3xl p-6 shadow-2xl shadow-violet-500/10 sm:p-7 [animation-delay:120ms]">
          <div className="pointer-events-none absolute -left-16 -bottom-16 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />

          <div className="relative mb-5">
            <p className="text-[10px] font-bold tracking-[2.5px] text-violet-400">
              HISTORY
            </p>
            <h2 className="mt-2 bg-gradient-to-r from-white to-violet-200 bg-clip-text text-xl font-bold tracking-tight text-transparent">
              Past reviews
            </h2>
          </div>

          {history.length === 0 && (
            <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-5 py-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 text-2xl text-violet-300 ring-1 ring-white/10">
                ◷
              </div>
              <p className="mt-4 text-sm text-slate-400">
                No reviews yet for this employee. Yours will be the first.
              </p>
            </div>
          )}

          <div className="relative space-y-4">
            {history.map((r) => (
              <article
                key={r.month}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-white/[0.06] hover:shadow-xl hover:shadow-violet-500/10"
              >
                {/* hover glow */}
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-violet-500/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-violet-400/70 to-transparent transition-transform duration-500 group-hover:scale-x-100" />

                <h3 className="relative text-sm font-bold text-white">
                  {monthLabel(r.month)}
                </h3>
                <p className="relative mt-2 flex flex-wrap gap-1.5 text-[10px] font-bold">
                  <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 text-indigo-200">
                    Output {r.output_quality}
                  </span>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-emerald-200">
                    Attendance {r.attendance}
                  </span>
                  <span className="rounded-full border border-amber-400/30 bg-amber-500/15 px-2.5 py-1 text-amber-200">
                    Teamwork {r.teamwork}
                  </span>
                </p>
                <p className="relative mt-3 text-sm leading-6 text-slate-300">
                  {r.comment}
                </p>
              </article>
            ))}
          </div>
        </aside>
      </main>
    </div>
  );
}