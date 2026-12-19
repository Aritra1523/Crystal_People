import { authed, db } from '@/lib/server';

const DIMS = ['output_quality', 'attendance', 'teamwork'] as const;
const list = (v: unknown) => (Array.isArray(v) ? v.map(String).slice(0, 4) : []);

export async function POST(req: Request) {
  const user = authed(req);
  if (!user || user.role !== 'employee')
    return Response.json({ error: 'The coach is for employees only.' }, { status: 403 });
  if (!process.env.GEMINI_API_KEY)
    return Response.json({ error: 'The coach is not configured yet.' }, { status: 503 });

  // Always the signed-in employee's own reviews. Read-only.
  const { data, error } = await db().from('reviews')
    .select('month,output_quality,attendance,teamwork,comment')
    .eq('employee_id', user.id).order('month', { ascending: false }).limit(6);
  if (error) return Response.json({ error: error.message }, { status: 500 });
  if (!data?.length)
    return Response.json({ error: 'No reviews yet. Your coach needs at least one review to work with.' }, { status: 400 });

  // Numbers are computed in code, so the AI cannot get them wrong.
  const stats = DIMS.map((k) => ({
    area: k.replace('_', ' '),
    average: +(data.reduce((s, r) => s + r[k], 0) / data.length).toFixed(1),
    latest: data[0][k],
    previous_month: data[1] ? data[1][k] : null,
  }));
  const history = [...data].reverse()
    .map((r) => `${r.month}: output ${r.output_quality}, attendance ${r.attendance}, teamwork ${r.teamwork}. Manager: "${r.comment}"`).join('\n');

  const prompt = `You are a supportive performance coach for ${user.name}. Use ONLY the data below.
Reviews found: ${data.length} (oldest first):
${history}

Computed stats: ${JSON.stringify(stats)}

Rules:
- Never invent achievements, weaknesses, incidents or numbers. Quote scores exactly as given.
- Base every point on the scores or the manager's comments.
- If there is only one review, say progress cannot be compared yet.
- This is guidance, not an official rating. Do not give a final grade.
- Speak to the employee as "you". Be specific, practical and encouraging.

Return ONLY JSON with this shape:
{"overview":"2-3 sentences","strengths":["..."],"improvements":["..."],"progress":"1-2 sentences comparing the latest review with earlier months","recommendations":["practical step"],"goals":["measurable goal for next month"]}
Each array has 2-3 short items.`;

  try {
    const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 900, responseMimeType: 'application/json' },
      }),
    });
    if (!res.ok) throw new Error(res.status === 429 ? 'rate limit' : `status ${res.status}`);
    const json = await res.json();
    const raw = json.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
    const p = JSON.parse(raw.replace(/```json|```/g, '').trim());
    return Response.json({
      report: {
        overview: String(p.overview ?? ''), progress: String(p.progress ?? ''),
        strengths: list(p.strengths), improvements: list(p.improvements),
        recommendations: list(p.recommendations), goals: list(p.goals),
      },
      based_on: data.length,
    });
  } catch (e) {
    const busy = e instanceof Error && e.message === 'rate limit';
    return Response.json({ error: busy ? 'The coach is busy right now. Try again in a minute.' : 'The coach could not build your report. Try again.' }, { status: 502 });
  }
}