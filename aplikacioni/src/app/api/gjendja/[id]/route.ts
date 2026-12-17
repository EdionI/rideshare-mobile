import { getSql } from "@/lib/db";
import { profiliIm } from "@/lib/lejet";

type Konteksti = { params: Promise<{ id: string }> };
const headers = { "Cache-Control": "private, no-store" };

function gabim(error: string, status: number) {
  return Response.json({ error }, { status, headers });
}

export async function GET(_: Request, { params }: Konteksti) {
  try {
    const { id } = await params;
    const profil = await profiliIm();
    const userId = profil?.id ?? null;
    const sql = getSql();
    const [row] = await sql`SELECT u.vende,
      COALESCE(u.shofer_id = ${userId} AND ${profil?.roli ?? ""} = 'shofer', false) AS pronar,
      COALESCE(${profil?.roli ?? ""} = 'udhetar' AND u.shofer_id IS NOT NULL, false) AS udhetar,
      COALESCE((SELECT jsonb_agg(
        jsonb_build_object('id', k.id::text, 'status', k.status, 'emri', p.emri) ORDER BY k.id
      ) FROM kerkesat k JOIN profilet p ON p.github_id = k.udhetar_id
      WHERE k.trip_id = u.id AND
        (k.udhetar_id = ${userId} OR (u.shofer_id = ${userId} AND ${profil?.roli ?? ""} = 'shofer'))
      ), '[]'::jsonb) AS kerkesat
      FROM udhetimet u WHERE u.id = ${id}`;
    return row ? Response.json(row, { headers }) : gabim("Udhëtimi nuk u gjet.", 404);
  } catch {
    return gabim("Gjendja nuk u lexua.", 503);
  }
}

export async function POST(request: Request, { params }: Konteksti) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return gabim("Pa leje.", 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return gabim("Formati nuk është i vlefshëm.", 415);
  try {
    const profil = await profiliIm();
    if (!profil) return gabim("Hyr me GitHub.", 401);
    const { id } = await params;
    const body = await request.json().catch(() => null);
    const sql = getSql();

    if (body?.veprimi === "kerko") {
      if (profil.roli !== "udhetar") return gabim("Vetëm udhëtari mund të kërkojë vend.", 403);
      const [row] = await sql`INSERT INTO kerkesat (trip_id, udhetar_id)
        SELECT id, ${profil.id} FROM udhetimet
        WHERE id = ${id} AND vende > 0 AND shofer_id IS NOT NULL
        ON CONFLICT DO NOTHING RETURNING id::text`;
      if (row) return Response.json(row, { status: 201, headers });
      const [existing] = await sql`SELECT id::text FROM kerkesat WHERE trip_id = ${id} AND udhetar_id = ${profil.id}`;
      return existing ? Response.json(existing, { headers }) : gabim("Ky udhëtim nuk pranon kërkesa të reja.", 409);
    }

    if ((body?.veprimi !== "accepted" && body?.veprimi !== "rejected") ||
        typeof body?.kerkesaId !== "string" || !/^[1-9]\d{0,18}$/.test(body.kerkesaId) ||
        BigInt(body.kerkesaId) > BigInt("9223372036854775807")) return gabim("Kërkesa nuk është e vlefshme.", 400);
    if (profil.roli !== "shofer") return gabim("Pa leje për këtë kërkesë.", 403);

    const [result] = await sql`SELECT pergjigju_kerkeses(${id}, ${body.kerkesaId}::bigint,
      ${profil.id}, ${body.veprimi}) AS kodi`;
    if (result.kodi === 200) return Response.json({ ruajtur: true }, { headers });
    if (result.kodi === 403) return gabim("Pa leje për këtë kërkesë.", 403);
    if (result.kodi === 404) return gabim("Kërkesa nuk u gjet.", 404);
    return gabim("Nuk ka vende të lira ose kërkesa ka marrë përgjigje.", 409);
  } catch {
    return gabim("Veprimi nuk u konfirmua. Kontrollo gjendjen dhe provo sërish.", 503);
  }
}
