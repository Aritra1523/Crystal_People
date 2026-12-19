// 'use client';

// import { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { api, monthLabel, useUser } from '@/lib/session';
// import Coach from '@/components/Coach';

// type Review = {
//   id: string;
//   month: string;
//   output_quality: number;
//   attendance: number;
//   teamwork: number;
//   comment: string;
//   created_at: string;
// };

// const DIMS = [
//   ['output_quality', 'Output Quality'],
//   ['attendance', 'Attendance'],
//   ['teamwork', 'Teamwork'],
// ] as const;

// export default function Employee() {
//   const user = useUser('employee');
//   const router = useRouter();

//   const [reviews, setReviews] = useState<Review[] | null>(null);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     if (!user) return;

//     api(user, '/api/reviews')
//       .then(async (res) => {
//         const json = await res.json();

//         if (res.ok) {
//           setReviews(json.reviews);
//         } else {
//           setError(json.error || 'Unable to load reviews');
//         }
//       })
//       .catch(() => {
//         setError('Something went wrong. Please try again.');
//       });
//   }, [user]);

//   if (!user) return null;

//   const latest = reviews?.[0];

//   const average = (review: Review) =>
//     (review.output_quality + review.attendance + review.teamwork) / 3;

//   const handleLogout = () => {
//     sessionStorage.clear();
//     router.push('/');
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 text-slate-800">

//       {/* Header */}
//       <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
//         <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">

//           <div className="flex items-center gap-3">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-700 text-sm font-bold text-white shadow-sm">
//               CP
//             </div>

//             <div>
//               <h1 className="text-base font-bold tracking-tight text-slate-900">
//                 Crystal People
//               </h1>
//               <p className="text-xs text-slate-500">
//                 Employee Portal
//               </p>
//             </div>
//           </div>

//           <div className="flex items-center gap-3 sm:gap-5">
//             <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
//               {user.name?.charAt(0).toUpperCase()}
//             </div>

//             <div className="hidden sm:block">
//               <p className="text-sm font-semibold text-slate-800">
//                 {user.name}
//               </p>
//               <p className="text-xs text-slate-500">Employee</p>
//             </div>

//             <button
//               onClick={handleLogout}
//               className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
//             >
//               Sign out
//             </button>
//           </div>
//         </div>
//       </header>

//       <main className="mx-auto max-w-7xl space-y-9 px-5 py-8 sm:px-8">

//         {/* Welcome Section */}
//         <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-800 to-indigo-600 p-7 text-white shadow-lg sm:p-10">
//           <div className="relative z-10 max-w-2xl">
//             <p className="mb-3 text-xs font-semibold tracking-[2px] text-indigo-200">
//               EMPLOYEE DASHBOARD
//             </p>

//             <h2 className="text-2xl font-bold sm:text-3xl">
//               Welcome back, {user.name}!
//             </h2>

//             <p className="mt-3 text-sm leading-7 text-indigo-100">
//               Track your performance, review your progress and
//               continue growing with Crystal People.
//             </p>
//           </div>

//           <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />
//           <div className="pointer-events-none absolute -bottom-28 right-28 h-64 w-64 rounded-full bg-white/5" />
//         </section>

//         {/* Statistics */}
//         <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

//           <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
//             <div className="flex items-center justify-between">
//               <p className="text-sm font-medium text-slate-500">
//                 Total Reviews
//               </p>
//               <span className="rounded-xl bg-blue-50 p-3 text-blue-600">
//                 <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M8 7h8M8 11h8M8 15h5M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z" />
//                 </svg>
//               </span>
//             </div>
//             <h3 className="mt-5 text-3xl font-bold text-slate-900">
//               {reviews?.length ?? '--'}
//             </h3>
//             <p className="mt-2 text-xs text-slate-400">
//               Performance check-ins
//             </p>
//           </div>

//           <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
//             <div className="flex items-center justify-between">
//               <p className="text-sm font-medium text-slate-500">
//                 Latest Average
//               </p>
//               <span className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
//                 <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M4 16l5-5 4 3 7-8M15 6h5v5" />
//                 </svg>
//               </span>
//             </div>
//             <h3 className="mt-5 text-3xl font-bold text-slate-900">
//               {latest ? `${average(latest).toFixed(1)}/5` : '--'}
//             </h3>
//             <p className="mt-2 text-xs text-slate-400">
//               Across all performance areas
//             </p>
//           </div>

//           <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:col-span-2 lg:col-span-1">
//             <div className="flex items-center justify-between">
//               <p className="text-sm font-medium text-slate-500">
//                 Latest Review
//               </p>
//               <span className="rounded-xl bg-violet-50 p-3 text-violet-600">
//                 <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//               </span>
//             </div>
//             <h3 className="mt-5 text-2xl font-bold text-slate-900">
//               {latest ? monthLabel(latest.month) : '--'}
//             </h3>
//             <p className="mt-2 text-xs text-slate-400">
//               Most recent check-in
//             </p>
//           </div>

//         </section>

//         {/* AI Coach */}
//         <section className="relative">
//           {/* Decorative background glow */}
//           <div className="pointer-events-none absolute -left-20 -top-10 h-64 w-64 rounded-full bg-indigo-100/50 blur-3xl" />
//           <div className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-violet-100/40 blur-3xl" />

//           <div className="relative mb-6 flex flex-wrap items-end justify-between gap-3">
//             <div>
//               <div className="flex items-center gap-2">
//                 <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25">
//                   <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364-6.364l-1.414 1.414M6.05 17.95l-1.414 1.414m12.728 0l-1.414-1.414M6.05 6.05L4.636 4.636M16 12a4 4 0 11-8 0 4 4 0 018 0z"
//                     />
//                   </svg>
//                 </span>
//                 <p className="text-[11px] font-bold tracking-[2px] text-indigo-600">
//                   PERSONAL DEVELOPMENT
//                 </p>
//               </div>

//               <h2 className="mt-3 bg-gradient-to-r from-slate-900 to-indigo-800 bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
//                 Your AI Coach
//               </h2>

//               <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
//                 Get personalised guidance to accelerate your professional growth.
//               </p>
//             </div>

//             {/* Subtle status pill */}
//             <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50/70 px-3.5 py-1.5 text-[11px] font-semibold text-indigo-700 shadow-sm">
//               <span className="relative flex h-1.5 w-1.5">
//                 <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
//                 <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-indigo-500" />
//               </span>
//               Always available
//             </span>
//           </div>

//           {/* Coach card wrapper with elevated styling */}
//           <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 p-1 shadow-sm ring-1 ring-indigo-100/50 backdrop-blur-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-indigo-500/5">
//             <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent" />
//             <Coach user={user} />
//           </div>
//         </section>

//         {/* Performance Reviews */}
//         <section>
//           <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
//             <div>
//               <p className="text-xs font-bold tracking-[1.5px] text-indigo-600">
//                 PERFORMANCE TRACKER
//               </p>
//               <h2 className="mt-2 text-xl font-bold text-slate-900">
//                 Your Check-ins
//               </h2>
//               <p className="mt-1 text-sm text-slate-500">
//                 Review your monthly performance and feedback.
//               </p>
//             </div>

//             {reviews && (
//               <span className="rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700">
//                 {reviews.length} Reviews
//               </span>
//             )}
//           </div>

//           {/* Error */}
//           {error && (
//             <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
//               {error}
//             </div>
//           )}

//           {/* Loading */}
//           {!reviews && !error && (
//             <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
//               <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
//               <p className="mt-4 text-sm text-slate-500">
//                 Loading your performance history...
//               </p>
//             </div>
//           )}

//           {/* Empty State */}
//           {reviews?.length === 0 && (
//             <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
//               <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-2xl text-indigo-600">
//                 ◷
//               </div>
//               <h3 className="mt-5 font-semibold text-slate-900">
//                 No reviews yet
//               </h3>
//               <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
//                 Your first monthly check-in will appear here
//                 once your manager submits it.
//               </p>
//             </div>
//           )}

//           {/* Review Cards */}
//           <div className="space-y-5">
//             {reviews?.map((review) => {
//               const avg = average(review);

//               return (
//                 <article
//                   key={review.id}
//                   className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:border-indigo-200 hover:shadow-2xl hover:shadow-indigo-500/10 sm:p-8"
//                 >
//                   {/* SMOKE BACKGROUND LAYER */}
//                   <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
//                     {/* base soft smoke gradient that fades in */}
//                     <div className="absolute inset-0 bg-gradient-to-br from-slate-100/0 via-indigo-50/0 to-violet-50/0 opacity-0 transition-opacity duration-700 group-hover:from-slate-100/60 group-hover:via-indigo-50/50 group-hover:to-violet-50/40 group-hover:opacity-100" />

//                     {/* drifting smoke blobs */}
//                     <div className="absolute -left-10 top-1/3 h-40 w-40 rounded-full bg-indigo-200/20 blur-3xl transition-all duration-[2000ms] ease-out group-hover:-translate-y-6 group-hover:translate-x-10 group-hover:scale-125 group-hover:bg-indigo-300/30" />
//                     <div className="absolute -right-8 top-0 h-48 w-48 rounded-full bg-violet-200/20 blur-3xl transition-all duration-[2400ms] ease-out group-hover:translate-y-8 group-hover:-translate-x-6 group-hover:scale-110 group-hover:bg-violet-300/25" />
//                     <div className="absolute bottom-0 left-1/4 h-36 w-36 rounded-full bg-sky-200/15 blur-3xl transition-all duration-[1800ms] ease-out group-hover:-translate-y-4 group-hover:translate-x-6 group-hover:scale-125 group-hover:bg-sky-300/20" />
//                     <div className="absolute right-1/3 top-1/2 h-28 w-28 rounded-full bg-indigo-100/20 blur-2xl transition-all duration-[2200ms] ease-out group-hover:translate-y-4 group-hover:-translate-x-4 group-hover:scale-150 group-hover:bg-indigo-200/30" />

//                     {/* moving haze bar */}
//                     <div className="absolute -inset-x-20 -top-1/2 h-[200%] w-[200%] rotate-12 bg-[radial-gradient(ellipse_at_center,rgba(199,210,254,0.08),transparent_60%)] opacity-0 transition-opacity duration-1000 group-hover:opacity-100" />
//                   </div>

//                   {/* subtle top accent line on hover */}
//                   <div className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100" />

//                   {/* CONTENT (elevated above smoke) */}
//                   <div className="relative z-10">
//                     <div className="flex items-center justify-between border-b border-slate-100 pb-5 transition-colors duration-500 group-hover:border-indigo-100">
//                       <div>
//                         <p className="text-[10px] font-bold tracking-[1.5px] text-slate-400 transition-colors duration-500 group-hover:text-indigo-400">
//                           MONTHLY REVIEW
//                         </p>
//                         <h3 className="mt-2 text-lg font-bold text-slate-900 transition-colors duration-500 group-hover:text-indigo-900">
//                           {monthLabel(review.month)}
//                         </h3>
//                       </div>

//                       <div className="rounded-xl bg-indigo-50 px-4 py-3 text-center transition-all duration-500 group-hover:-translate-y-0.5 group-hover:bg-indigo-100 group-hover:shadow-md group-hover:shadow-indigo-500/20">
//                         <p className="text-2xl font-bold text-indigo-700">
//                           {avg.toFixed(1)}
//                         </p>
//                         <p className="text-[10px] font-semibold text-indigo-500">
//                           OUT OF 5
//                         </p>
//                       </div>
//                     </div>

//                     {/* Performance Scores */}
//                     <div className="mt-6 space-y-6">
//                       {DIMS.map(([key, label]) => {
//                         const score = review[key];

//                         return (
//                           <div
//                             key={key}
//                             className="grid grid-cols-[105px_1fr_38px] items-center gap-3 sm:grid-cols-[150px_1fr_45px]"
//                           >
//                             <span className="text-xs font-medium text-slate-600 sm:text-sm">
//                               {label}
//                             </span>

//                             <div className="h-2 overflow-hidden rounded-full bg-slate-100 transition-colors duration-500 group-hover:bg-slate-200/70">
//                               <div
//                                 className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-700 ease-out group-hover:shadow-[0_0_10px_rgba(99,102,241,0.55)]"
//                                 style={{
//                                   width: `${Math.min(100, Math.max(0, score * 20))}%`,
//                                 }}
//                               />
//                             </div>

//                             <span className="text-right text-xs font-bold text-slate-700">
//                               {score}/5
//                             </span>
//                           </div>
//                         );
//                       })}
//                     </div>

//                     {/* Feedback */}
//                     {review.comment && (
//                       <div className="mt-7 rounded-xl bg-slate-50 p-5 transition-all duration-500 group-hover:bg-white/80 group-hover:shadow-inner group-hover:ring-1 group-hover:ring-indigo-100">
//                         <p className="text-[10px] font-bold tracking-[1.5px] text-slate-400 transition-colors duration-500 group-hover:text-indigo-400">
//                           MANAGER FEEDBACK
//                         </p>
//                         {review.comment && (
//   <div className="group/feedback relative mt-7 rounded-xl p-[1.5px] transition-all duration-500">
//     {/* Animated rainbow border layer */}
//     <div className="absolute inset-0 rounded-xl bg-[conic-gradient(from_var(--angle),#6366f1,#8b5cf6,#ec4899,#f59e0b,#10b981,#06b6d4,#6366f1)] opacity-60 blur-[1px] transition-opacity duration-500 group-hover/feedback:opacity-100" />

//     {/* Rotating conic gradient on hover (uses CSS variable + keyframes) */}
//     <style>{`
//       @property --angle {
//         syntax: '<angle>';
//         initial-value: 0deg;
//         inherits: false;
//       }
//       @keyframes rainbow-spin {
//         to { --angle: 360deg; }
//       }
//       .group\\/feedback:hover .rainbow-spin {
//         animation: rainbow-spin 4s linear infinite;
//       }
//     `}</style>

//     <div className="rainbow-spin relative rounded-[10.5px] bg-white/90 p-5 backdrop-blur-sm">
//       <p className="text-[10px] font-bold tracking-[1.5px] text-slate-400 transition-colors duration-500 group-hover/feedback:text-indigo-400">
//         MANAGER FEEDBACK
//       </p>
//       <p className="mt-3 text-sm leading-7 text-slate-600">
//         {review.comment}
//       </p>
//     </div>
//   </div>
// )}
//                       </div>
//                     )}
//                   </div>
//                 </article>
//               );
//             })}
//           </div>
//         </section>

//         {/* Footer */}
//         <footer className="flex flex-col justify-between gap-2 border-t border-slate-200 py-6 text-xs text-slate-400 sm:flex-row">
//           <p>© {new Date().getFullYear()} Crystal People. All rights reserved.</p>
//           <p>Employee Performance Portal</p>
//         </footer>

//       </main>
//     </div>
//   );
// }


'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, monthLabel, useUser } from '@/lib/session';
import Coach from '@/components/Coach';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';

type Review = {
  id: string;
  month: string;
  output_quality: number;
  attendance: number;
  teamwork: number;
  comment: string;
  created_at: string;
};

const DIMS = [
  ['output_quality', 'Output Quality'],
  ['attendance', 'Attendance'],
  ['teamwork', 'Teamwork'],
] as const;

export default function Employee() {
  const user = useUser('employee');
  const router = useRouter();

  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;

    api(user, '/api/reviews')
      .then(async (res) => {
        const json = await res.json();

        if (res.ok) {
          setReviews(json.reviews);
        } else {
          setError(json.error || 'Unable to load reviews');
        }
      })
      .catch(() => {
        setError('Something went wrong. Please try again.');
      });
  }, [user]);

  if (!user) return null;

  const latest = reviews?.[0];

  const average = (review: Review) =>
    (review.output_quality + review.attendance + review.teamwork) / 3;

  const handleLogout = () => {
    sessionStorage.clear();
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-700 text-sm font-bold text-white shadow-sm">
              CP
            </div>

            <div>
              <h1 className="text-base font-bold tracking-tight text-slate-900">
                Crystal People
              </h1>
              <p className="text-xs text-slate-500">
                Employee Portal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
              {user.name?.charAt(0).toUpperCase()}
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">
                {user.name}
              </p>
              <p className="text-xs text-slate-500">Employee</p>
            </div>

            <button
              onClick={handleLogout}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-9 px-5 py-8 sm:px-8">

        {/* Welcome Section */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-800 to-indigo-600 p-7 text-white shadow-lg sm:p-10">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-3 text-xs font-semibold tracking-[2px] text-indigo-200">
              EMPLOYEE DASHBOARD
            </p>

            <h2 className="text-2xl font-bold sm:text-3xl">
              Welcome back, {user.name}!
            </h2>

            <p className="mt-3 text-sm leading-7 text-indigo-100">
              Track your performance, review your progress and
              continue growing with Crystal People.
            </p>
          </div>

          <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 right-28 h-64 w-64 rounded-full bg-white/5" />
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Total Reviews
              </p>
              <span className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M8 7h8M8 11h8M8 15h5M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z" />
                </svg>
              </span>
            </div>
            <h3 className="mt-5 text-3xl font-bold text-slate-900">
              {reviews?.length ?? '--'}
            </h3>
            <p className="mt-2 text-xs text-slate-400">
              Performance check-ins
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Latest Average
              </p>
              <span className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M4 16l5-5 4 3 7-8M15 6h5v5" />
                </svg>
              </span>
            </div>
            <h3 className="mt-5 text-3xl font-bold text-slate-900">
              {latest ? `${average(latest).toFixed(1)}/5` : '--'}
            </h3>
            <p className="mt-2 text-xs text-slate-400">
              Across all performance areas
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Latest Review
              </p>
              <span className="rounded-xl bg-violet-50 p-3 text-violet-600">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
            </div>
            <h3 className="mt-5 text-2xl font-bold text-slate-900">
              {latest ? monthLabel(latest.month) : '--'}
            </h3>
            <p className="mt-2 text-xs text-slate-400">
              Most recent check-in
            </p>
          </div>

        </section>

        {/* Performance Trend Chart */}
        <section>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-[1.5px] text-indigo-600">
                PERFORMANCE TREND
              </p>
              <h2 className="mt-2 text-xl font-bold text-slate-900">
                Score History
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Track how each area has evolved across your reviews.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {reviews && reviews.length > 0 ? (
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={[...reviews]
                      .slice()
                      .reverse()
                      .map((r) => ({
                        month: monthLabel(r.month),
                        'Output Quality': r.output_quality,
                        Attendance: r.attendance,
                        Teamwork: r.teamwork,
                        Average: Number(average(r).toFixed(2)),
                      }))}
                    margin={{ top: 10, right: 20, left: -10, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 11, fill: '#64748b' }}
                      axisLine={{ stroke: '#e2e8f0' }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 5]}
                      ticks={[0, 1, 2, 3, 4, 5]}
                      tick={{ fontSize: 11, fill: '#64748b' }}
                      axisLine={{ stroke: '#e2e8f0' }}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 12,
                        border: '1px solid #e2e8f0',
                        boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
                        fontSize: 12,
                      }}
                    />
                    <Legend
                      wrapperStyle={{ fontSize: 12, paddingTop: 10 }}
                      iconType="circle"
                    />
                    <Line
                      type="monotone"
                      dataKey="Output Quality"
                      stroke="#6366f1"
                      strokeWidth={2.5}
                      dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="Attendance"
                      stroke="#10b981"
                      strokeWidth={2.5}
                      dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="Teamwork"
                      stroke="#f59e0b"
                      strokeWidth={2.5}
                      dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="Average"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="flex h-64 items-center justify-center text-sm text-slate-400">
                {reviews ? 'No data to chart yet.' : 'Loading chart...'}
              </div>
            )}
          </div>
        </section>

        {/* AI Coach */}
        <section className="relative">
          {/* Decorative background glow */}
          <div className="pointer-events-none absolute -left-20 -top-10 h-64 w-64 rounded-full bg-indigo-100/50 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-violet-100/40 blur-3xl" />

          <div className="relative mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364-6.364l-1.414 1.414M6.05 17.95l-1.414 1.414m12.728 0l-1.414-1.414M6.05 6.05L4.636 4.636M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </span>
                <p className="text-[11px] font-bold tracking-[2px] text-indigo-600">
                  PERSONAL DEVELOPMENT
                </p>
              </div>

              <h2 className="mt-3 bg-gradient-to-r from-slate-900 to-indigo-800 bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
                Your AI Coach
              </h2>

              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                Get personalised guidance to accelerate your professional growth.
              </p>
            </div>

            {/* Subtle status pill */}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50/70 px-3.5 py-1.5 text-[11px] font-semibold text-indigo-700 shadow-sm">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-indigo-500" />
              </span>
              Always available
            </span>
          </div>

          {/* Coach card wrapper with elevated styling */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 p-1 shadow-sm ring-1 ring-indigo-100/50 backdrop-blur-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-indigo-500/5">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent" />
            <Coach user={user} />
          </div>
        </section>

        {/* Performance Reviews */}
        <section>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-[1.5px] text-indigo-600">
                PERFORMANCE TRACKER
              </p>
              <h2 className="mt-2 text-xl font-bold text-slate-900">
                Your Check-ins
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Review your monthly performance and feedback.
              </p>
            </div>

            {reviews && (
              <span className="rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700">
                {reviews.length} Reviews
              </span>
            )}
          </div>

          {/* Error */}
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Loading */}
          {!reviews && !error && (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
              <p className="mt-4 text-sm text-slate-500">
                Loading your performance history...
              </p>
            </div>
          )}

          {/* Empty State */}
          {reviews?.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-2xl text-indigo-600">
                ◷
              </div>
              <h3 className="mt-5 font-semibold text-slate-900">
                No reviews yet
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                Your first monthly check-in will appear here
                once your manager submits it.
              </p>
            </div>
          )}

          {/* Review Cards */}
          <div className="space-y-5">
            {reviews?.map((review) => {
              const avg = average(review);

              return (
                <article
                  key={review.id}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:border-indigo-200 hover:shadow-2xl hover:shadow-indigo-500/10 sm:p-8"
                >
                  {/* SMOKE BACKGROUND LAYER */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-100/0 via-indigo-50/0 to-violet-50/0 opacity-0 transition-opacity duration-700 group-hover:from-slate-100/60 group-hover:via-indigo-50/50 group-hover:to-violet-50/40 group-hover:opacity-100" />
                    <div className="absolute -left-10 top-1/3 h-40 w-40 rounded-full bg-indigo-200/20 blur-3xl transition-all duration-[2000ms] ease-out group-hover:-translate-y-6 group-hover:translate-x-10 group-hover:scale-125 group-hover:bg-indigo-300/30" />
                    <div className="absolute -right-8 top-0 h-48 w-48 rounded-full bg-violet-200/20 blur-3xl transition-all duration-[2400ms] ease-out group-hover:translate-y-8 group-hover:-translate-x-6 group-hover:scale-110 group-hover:bg-violet-300/25" />
                    <div className="absolute bottom-0 left-1/4 h-36 w-36 rounded-full bg-sky-200/15 blur-3xl transition-all duration-[1800ms] ease-out group-hover:-translate-y-4 group-hover:translate-x-6 group-hover:scale-125 group-hover:bg-sky-300/20" />
                    <div className="absolute right-1/3 top-1/2 h-28 w-28 rounded-full bg-indigo-100/20 blur-2xl transition-all duration-[2200ms] ease-out group-hover:translate-y-4 group-hover:-translate-x-4 group-hover:scale-150 group-hover:bg-indigo-200/30" />
                    <div className="absolute -inset-x-20 -top-1/2 h-[200%] w-[200%] rotate-12 bg-[radial-gradient(ellipse_at_center,rgba(199,210,254,0.08),transparent_60%)] opacity-0 transition-opacity duration-1000 group-hover:opacity-100" />
                  </div>

                  {/* subtle top accent line on hover */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100" />

                  {/* CONTENT (elevated above smoke) */}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-5 transition-colors duration-500 group-hover:border-indigo-100">
                      <div>
                        <p className="text-[10px] font-bold tracking-[1.5px] text-slate-400 transition-colors duration-500 group-hover:text-indigo-400">
                          MONTHLY REVIEW
                        </p>
                        <h3 className="mt-2 text-lg font-bold text-slate-900 transition-colors duration-500 group-hover:text-indigo-900">
                          {monthLabel(review.month)}
                        </h3>
                      </div>

                      <div className="rounded-xl bg-indigo-50 px-4 py-3 text-center transition-all duration-500 group-hover:-translate-y-0.5 group-hover:bg-indigo-100 group-hover:shadow-md group-hover:shadow-indigo-500/20">
                        <p className="text-2xl font-bold text-indigo-700">
                          {avg.toFixed(1)}
                        </p>
                        <p className="text-[10px] font-semibold text-indigo-500">
                          OUT OF 5
                        </p>
                      </div>
                    </div>

                    {/* Performance Scores */}
                    <div className="mt-6 space-y-6">
                      {DIMS.map(([key, label]) => {
                        const score = review[key];

                        return (
                          <div
                            key={key}
                            className="grid grid-cols-[105px_1fr_38px] items-center gap-3 sm:grid-cols-[150px_1fr_45px]"
                          >
                            <span className="text-xs font-medium text-slate-600 sm:text-sm">
                              {label}
                            </span>

                            <div className="h-2 overflow-hidden rounded-full bg-slate-100 transition-colors duration-500 group-hover:bg-slate-200/70">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-700 ease-out group-hover:shadow-[0_0_10px_rgba(99,102,241,0.55)]"
                                style={{
                                  width: `${Math.min(100, Math.max(0, score * 20))}%`,
                                }}
                              />
                            </div>

                            <span className="text-right text-xs font-bold text-slate-700">
                              {score}/5
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Feedback – rainbow border */}
                    {review.comment && (
                      <div className="group/feedback relative mt-7 rounded-xl p-[1.5px] transition-all duration-500">
                        {/* Animated rainbow border layer */}
                        <div className="absolute inset-0 rounded-xl bg-[conic-gradient(from_var(--angle),#6366f1,#8b5cf6,#ec4899,#f59e0b,#10b981,#06b6d4,#6366f1)] opacity-60 blur-[1px] transition-opacity duration-500 group-hover/feedback:opacity-100" />

                        <style>{`
                          @property --angle {
                            syntax: '<angle>';
                            initial-value: 0deg;
                            inherits: false;
                          }
                          @keyframes rainbow-spin {
                            to { --angle: 360deg; }
                          }
                          .group\\/feedback:hover .rainbow-spin {
                            animation: rainbow-spin 4s linear infinite;
                          }
                        `}</style>

                        <div className="rainbow-spin relative rounded-[10.5px] bg-white/90 p-5 backdrop-blur-sm">
                          <p className="text-[10px] font-bold tracking-[1.5px] text-slate-400 transition-colors duration-500 group-hover/feedback:text-indigo-400">
                            MANAGER FEEDBACK
                          </p>
                          <p className="mt-3 text-sm leading-7 text-slate-600">
                            {review.comment}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Footer */}
       {/* Footer */}
<footer className="relative mt-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/70 px-6 py-7 shadow-sm backdrop-blur-sm sm:px-8">
  {/* subtle gradient top accent */}
  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent" />

  {/* soft corner glows */}
  <div className="pointer-events-none absolute -left-16 -top-16 h-40 w-40 rounded-full bg-indigo-100/40 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-violet-100/40 blur-3xl" />

  <div className="relative flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
    {/* Left: brand + thank you */}
    <div className="flex flex-col items-center gap-2 sm:flex-row sm:items-center sm:gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-sm font-bold text-white shadow-md shadow-indigo-500/25">
        CP
      </div>

      <div>
        <p className="text-sm font-bold tracking-tight text-slate-800">
          Thank you for growing with Crystal People
        </p>
        <p className="text-xs font-medium text-slate-400">
          © {new Date().getFullYear()} Crystal People. All rights reserved.
        </p>
      </div>
    </div>

    {/* Right: tagline + heart */}
    <div className="flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/70 px-4 py-1.5 text-[11px] font-semibold text-indigo-700 shadow-sm">
      <svg className="h-3.5 w-3.5 text-pink-500" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 21s-6.716-4.297-9.428-7.01C.33 11.75.33 8.25 2.572 6.01 4.5 4.08 7.5 4.08 9.428 6.01L12 8.58l2.572-2.57c1.928-1.93 4.928-1.93 6.856 0 2.242 2.24 2.242 5.74 0 7.98C18.716 16.703 12 21 12 21z" />
      </svg>
      Employee Performance Portal
    </div>
  </div>
</footer>

      </main>
    </div>
  );
}