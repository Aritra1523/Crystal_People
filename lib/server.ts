import { createClient } from '@supabase/supabase-js';
import { EMPLOYEES } from './employees';

export const db = () =>
  createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

// Hardcoded users (assignment allows this). Passwords stay server-side.
export type User = { id: string; name: string; username: string; role: 'manager' | 'employee' };
const CREDS = [
  { id: 'm1', name: 'Maya Rao', username: 'manager', password: 'manager123', role: 'manager' as const },
  ...EMPLOYEES.map((e) => ({
    id: e.id, name: e.name, username: e.name.split(' ')[0].toLowerCase(),
    password: 'crystal123', role: 'employee' as const,
  })),
];

export function login(username: string, password: string): User | null {
  const u = CREDS.find((c) => c.username === username.trim().toLowerCase() && c.password === password);
  return u ? { id: u.id, name: u.name, username: u.username, role: u.role } : null;
}
// Prototype auth: trusts the x-user-id header. Replace with Supabase Auth + RLS for production.
export function authed(req: Request): User | null {
  const id = req.headers.get('x-user-id');
  const u = CREDS.find((c) => c.id === id);
  return u ? { id: u.id, name: u.name, username: u.username, role: u.role } : null;
}
