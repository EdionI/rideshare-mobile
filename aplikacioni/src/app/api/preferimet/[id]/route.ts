import { getSql } from "@/lib/db";
import { profiliIm } from "@/lib/lejet";

type Konteksti = { params: Promise<{ id: string }> };

async function preferimi({ params }: Konteksti, ruaj: boolean) {
  try {
    const profil = await profiliIm();
    if (!profil) return Response.json({ error: "Hyr me GitHub." }, { status: 401 });
    const { id } = await params;
    const sql = getSql();
    if (ruaj) {
      await sql`INSERT INTO preferimet (user_id, trip_id)
        SELECT ${profil.id}, id FROM udhetimet WHERE id = ${id}
        ON CONFLICT DO NOTHING`;
    }
    const [gjendja] = await sql`SELECT
      EXISTS (SELECT 1 FROM preferimet WHERE user_id = ${profil.id} AND trip_id = u.id) AS ruajtur,
      (SELECT count(*)::int FROM preferimet WHERE trip_id = u.id) AS numri
      FROM udhetimet u WHERE id = ${id}`;
    if (!gjendja) return Response.json({ error: "Udhëtimi nuk u gjet." }, { status: 404 });
    return Response.json(gjendja, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return Response.json({ error: "Preferimi nuk mund të verifikohej. Provo sërish." }, { status: 503 });
  }
}

export async function GET(_: Request, ctx: Konteksti) {
  return preferimi(ctx, false);
}

export async function POST(request: Request, ctx: Konteksti) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ error: "Kërkesë e palejuar." }, { status: 403 });
  }
  return preferimi(ctx, true);
}
