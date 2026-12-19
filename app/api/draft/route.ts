import { authed, db } from "@/lib/server";
import { EMPLOYEES } from "@/lib/employees";

// AI feature: turn a manager's rough notes + scores + the employee's past reviews
// into a specific, trend-aware draft comment. The manager always edits and submits.
export async function POST(req: Request) {
  const user = authed(req);
  if (!user || user.role !== "manager")
    return Response.json({ error: "Managers only." }, { status: 403 });
  const {
    employee_id,
    month,
    output_quality,
    attendance,
    teamwork,
    notes = "",
  } = await req.json().catch(() => ({}));
  const emp = EMPLOYEES.find((e) => e.id === employee_id);
  if (!emp)
    return Response.json({ error: "Unknown employee." }, { status: 400 });
  if (!process.env.GEMINI_API_KEY)
    return Response.json(
      {
        error:
          "AI is not configured. You can still write the comment yourself.",
      },
      { status: 503 },
    );

  const { data: past } = await db()
    .from("reviews")
    .select("month,output_quality,attendance,teamwork,comment")
    .eq("employee_id", employee_id)
    .lt("month", month)
    .order("month", { ascending: false })
    .limit(3);
  const history =
    (past ?? [])
      .map(
        (r) =>
          `${r.month}: output ${r.output_quality}, attendance ${r.attendance}, teamwork ${r.teamwork}. "${r.comment}"`,
      )
      .join("\n") || "No previous reviews.";

  const prompt = `You help a manager write a monthly performance review comment for ${emp.name}.
Scores this month (1-5): Output Quality ${output_quality}, Attendance ${attendance}, Teamwork ${teamwork}.
Manager's rough notes: ${notes.trim() || "(none)"}
Previous reviews (newest first):
${history}

Write 3-5 sentences addressed to the employee ("you"). Rules:
- Mention what changed versus previous months, using the actual numbers when relevant.
- Use ONLY facts from the notes and scores. Never invent projects, incidents or praise.
- If a score is 2 or lower, be direct and give one concrete next step. Be constructive, not harsh.
- If notes are empty, keep it general and say so honestly rather than making up detail.
- Plain text only, no headings or bullet points.`;

  try {
    const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 400 },
        }),
      },
    );
    if (!res.ok)
      throw new Error(
        res.status === 429 ? "rate limit" : `status ${res.status}`,
      );
    const json = await res.json();
    const comment = json.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!comment) throw new Error("empty response");
    return Response.json({ comment });
  } catch (e) {
    const why =
      e instanceof Error && e.message === "rate limit"
        ? "The AI is busy right now."
        : "The AI could not draft a comment.";
    return Response.json(
      { error: `${why} Write the comment yourself or try again in a minute.` },
      { status: 502 },
    );
  }
}
