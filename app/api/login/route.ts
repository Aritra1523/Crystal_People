import { login } from '@/lib/server';

export async function POST(req: Request) {
  const { username = '', password = '' } = await req.json().catch(() => ({}));
  const user = login(username, password);
  if (!user) return Response.json({ error: 'Wrong username or password.' }, { status: 401 });
  return Response.json({ user });
}
