import { getSql } from "@/lib/db";
import { profiliIm } from "@/lib/lejet";

const headers = { "Cache-Control": "private, no-store" };

export async function GET() {
  try {
    const profil = await profiliIm();
    if (!profil) return Response.json([], { status: 401, headers });
    const sql = getSql();
    const rows = await sql`SELECT n.id::text, n.kerkesa_id::text, k.trip_id, k.status, n.read_at
      FROM njoftimet n JOIN kerkesat k ON k.id = n.kerkesa_id
      WHERE n.recipient_id = ${profil.id} ORDER BY n.id DESC`;
    return Response.json(rows, { headers });
  } catch {
    return Response.json({ error: "Njoftimet nuk u lexuan." }, { status: 503, headers });
  }
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return Response.json({}, { status: 403, headers });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return Response.json({}, { status: 415, headers });
  try {
    const profil = await profiliIm();
    if (!profil) return Response.json({}, { status: 401, headers });
    const body = await request.json().catch(() => null);
    if (typeof body?.id !== "string" || !/^[1-9]\d{0,18}$/.test(body.id) ||
        BigInt(body.id) > BigInt("9223372036854775807")) return Response.json({}, { status: 400, headers });
    const sql = getSql();
    const [row] = await sql`UPDATE njoftimet
      SET read_at = COALESCE(read_at, now())
      WHERE id = ${body.id}::bigint AND recipient_id = ${profil.id}
      RETURNING read_at`;
    return row ? Response.json(row, { headers }) : Response.json({}, { status: 404, headers });
  } catch {
    return Response.json({}, { status: 503, headers });
  }
}
