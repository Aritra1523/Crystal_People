// 'use client';
// import { useState } from 'react';
// import { useRouter } from 'next/navigation';

// export default function Login() {
//   const router = useRouter();
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const [busy, setBusy] = useState(false);

//   async function submit(e: React.FormEvent) {
//     e.preventDefault();
//     setBusy(true); setError('');
//     const res = await fetch('/api/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ username, password }) });
//     const json = await res.json();
//     setBusy(false);
//     if (!res.ok) return setError(json.error);
//     sessionStorage.setItem('cp_user', JSON.stringify(json.user));
//     router.push(json.user.role === 'manager' ? '/manager' : '/employee');
//   }
//   const fill = (u: string, p: string) => { setUsername(u); setPassword(p); };

//   return (
//     <main className="login">
//       <section className="login-card">
//         <h1>Crystal People</h1>
//         <p className="muted">Monthly check-ins for the team.</p>
//         <form onSubmit={submit}>
//           <label>Username<input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required /></label>
//           <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required /></label>
//           {error && <p className="error" role="alert">{error}</p>}
//           <button className="primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
//         </form>
//         <div className="demo">
//           <p className="muted">Demo accounts (click to fill)</p>
//           <button type="button" onClick={() => fill('manager', 'manager123')}>Manager: manager / manager123</button>
//           <button type="button" onClick={() => fill('aarav', 'crystal123')}>Employee: aarav / crystal123</button>
//           <p className="muted small">All 20 employees use their first name in lowercase and the password crystal123.</p>
//         </div>
//       </section>
//     </main>
//   );
// }


'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError('');
    const res = await fetch('/api/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ username, password }) });
    const json = await res.json();
    setBusy(false);
    if (!res.ok) return setError(json.error);
    sessionStorage.setItem('cp_user', JSON.stringify(json.user));
    router.push(json.user.role === 'manager' ? '/manager' : '/employee');
  }
  const fill = (u: string, p: string) => { setUsername(u); setPassword(p); };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0b1020] px-4 py-10 text-slate-200 antialiased">
      {/* Animated aurora background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] animate-[blob_18s_ease-in-out_infinite] rounded-full bg-indigo-600/30 blur-3xl" />
        <div className="absolute -bottom-40 -right-32 h-[34rem] w-[34rem] animate-[blob_22s_ease-in-out_infinite_reverse] rounded-full bg-violet-600/30 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 animate-[pulse_8s_ease-in-out_infinite] rounded-full bg-fuchsia-500/10 blur-3xl" />
        {/* grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(40px, -30px) scale(1.1); }
          66% { transform: translate(-30px, 30px) scale(0.95); }
        }
        @keyframes floatUp {
          0% { opacity: 0; transform: translateY(18px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(99,102,241,0.35); }
          50% { box-shadow: 0 0 0 10px rgba(99,102,241,0); }
        }
        .login-card-anim { animation: floatUp 0.7s cubic-bezier(0.2,0.8,0.2,1) both; }
      `}</style>

      <section className="relative w-full max-w-md login-card-anim">
        {/* Card with glass + animated border glow */}
        <div className="group relative rounded-3xl p-[1.5px]">
          {/* rotating conic border */}
          <div className="absolute inset-0 rounded-3xl bg-[conic-gradient(from_var(--angle),#6366f1,#8b5cf6,#ec4899,#06b6d4,#6366f1)] opacity-70 blur-[2px] transition-opacity duration-500 group-hover:opacity-100 animate-[spin_8s_linear_infinite]" />

          <div className="relative overflow-hidden rounded-[calc(1.5rem-1.5px)] border border-white/10 bg-slate-900/80 backdrop-blur-2xl">
            {/* top light bar */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

            <div className="px-7 py-8 sm:px-9 sm:py-10">
              {/* Brand */}
              <div className="flex flex-col items-center text-center">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-lg font-bold text-white shadow-xl shadow-indigo-500/40 ring-4 ring-indigo-500/20 animate-[glowPulse_3s_ease-in-out_infinite]">
                  CP
                  <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-slate-900" />
                </div>

                <h1 className="mt-5 bg-gradient-to-r from-white via-indigo-200 to-violet-200 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
                  Crystal People
                </h1>
                <p className="mt-2 text-sm text-slate-400">
                  Monthly check-ins for the team.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={submit} className="mt-8 space-y-5">
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[1.5px] text-slate-400">
                    Username
                  </span>
                  <div className="group/input relative">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within/input:text-indigo-400">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </span>
                    <input
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      autoComplete="username"
                      required
                      placeholder="Enter your username"
                      className="block w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm font-medium text-white outline-none transition-all duration-200 placeholder:text-slate-500 hover:border-white/20 focus:border-indigo-400/60 focus:bg-white/10 focus:ring-4 focus:ring-indigo-500/20"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[1.5px] text-slate-400">
                    Password
                  </span>
                  <div className="group/input relative">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within/input:text-indigo-400">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </span>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      required
                      placeholder="Enter your password"
                      className="block w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm font-medium text-white outline-none transition-all duration-200 placeholder:text-slate-500 hover:border-white/20 focus:border-indigo-400/60 focus:bg-white/10 focus:ring-4 focus:ring-indigo-500/20"
                    />
                  </div>
                </label>

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300 shadow-sm ring-1 ring-red-500/20 animate-[floatUp_0.3s_ease-out]"
                  >
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                    </svg>
                    <span>{error}</span>
                  </div>
                )}

                <button
                  disabled={busy}
                  className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-500 bg-[length:200%_100%] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:bg-[position:100%_0] hover:shadow-xl hover:shadow-violet-500/40 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  {busy && (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  )}
                  <span className="relative">{busy ? 'Signing in…' : 'Sign in'}</span>
                </button>
              </form>

              {/* Divider */}
              <div className="my-7 flex items-center gap-3">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-slate-500">or</span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              {/* Demo accounts */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-center text-[11px] font-bold uppercase tracking-[1.5px] text-slate-400">
                  Demo accounts (click to fill)
                </p>

                <div className="mt-3 grid grid-cols-1 gap-2">
                  <button
                    type="button"
                    onClick={() => fill('manager', 'manager123')}
                    className="group/demo flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-left text-xs font-medium text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-violet-200 hover:shadow-lg hover:shadow-violet-500/10 active:scale-[0.98]"
                  >
                    <span className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-500/20 text-[10px] font-bold text-violet-300 transition-colors group-hover/demo:bg-violet-500/30">M</span>
                      <span className="font-semibold">Manager</span>
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 transition-colors group-hover/demo:text-violet-300">manager / manager123</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fill('aarav', 'crystal123')}
                    className="group/demo flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-left text-xs font-medium text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10 active:scale-[0.98]"
                  >
                    <span className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-500/20 text-[10px] font-bold text-indigo-300 transition-colors group-hover/demo:bg-indigo-500/30">E</span>
                      <span className="font-semibold">Employee</span>
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 transition-colors group-hover/demo:text-indigo-300">aarav / crystal123</span>
                  </button>
                </div>

                <p className="mt-3 text-center text-[11px] leading-5 text-slate-500">
                  All 20 employees use their first name in lowercase and the password{' '}
                  <span className="font-mono font-semibold text-slate-400">crystal123</span>.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tiny footer */}
        <p className="mt-6 text-center text-[11px] font-medium text-slate-500">
          © {new Date().getFullYear()} Crystal People · Secure team portal
        </p>
      </section>
    </main>
  );
}