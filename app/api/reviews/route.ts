import { authed, db } from "@/lib/server";
import { EMPLOYEES } from "@/lib/employees";

export async function GET(req: Request) {
  const user = authed(req);
  if (!user) return Response.json({ error: "Not signed in." }, { status: 401 });
  const asked = new URL(req.url).searchParams.get("employeeId");
  // Employees can only ever read their own reviews.
  const employeeId = user.role === "employee" ? user.id : asked;
  if (!employeeId)
    return Response.json({ error: "employeeId is required." }, { status: 400 });
  const { data, error } = await db()
    .from("reviews")
    .select("*")
    .eq("employee_id", employeeId)
    .order("month", { ascending: false });
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ reviews: data });
}

export async function POST(req: Request) {
  const user = authed(req);
  if (!user || user.role !== "manager")
    return Response.json(
      { error: "Only managers can submit reviews." },
      { status: 403 },
    );
  const b = await req.json().catch(() => ({}));
  const scores = [b.output_quality, b.attendance, b.teamwork];
  if (!EMPLOYEES.some((e) => e.id === b.employee_id))
    return Response.json({ error: "Unknown employee." }, { status: 400 });
  if (!/^\d{4}-\d{2}$/.test(b.month ?? ""))
    return Response.json({ error: "Pick a valid month." }, { status: 400 });
  if (!scores.every((s) => Number.isInteger(s) && s >= 1 && s <= 5))
    return Response.json(
      { error: "Scores must be whole numbers from 1 to 5." },
      { status: 400 },
    );
  if (!String(b.comment ?? "").trim())
    return Response.json(
      { error: "Add a comment before saving." },
      { status: 400 },
    );

  const { error } = await db().from("reviews").insert({
    employee_id: b.employee_id,
    month: b.month,
    output_quality: b.output_quality,
    attendance: b.attendance,
    teamwork: b.teamwork,
    comment: b.comment.trim(),
    reviewed_by: user.id,
  });
  if (error?.code === "23505")
    return Response.json(
      { error: "This employee already has a review for that month." },
      { status: 409 },
    );
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}
