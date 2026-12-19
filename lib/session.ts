'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export type SessionUser = { id: string; name: string; role: 'manager' | 'employee' };

export function useUser(role: SessionUser['role']) {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(null);
  useEffect(() => {
    const raw = sessionStorage.getItem('cp_user');
    const u = raw ? (JSON.parse(raw) as SessionUser) : null;
    if (!u || u.role !== role) router.replace('/');
    else setUser(u);
  }, [role, router]);
  return user;
}

export const api = (u: SessionUser, url: string, init: RequestInit = {}) =>
  fetch(url, { ...init, headers: { 'content-type': 'application/json', 'x-user-id': u.id } });

export const monthLabel = (m: string) =>
  new Date(m + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
