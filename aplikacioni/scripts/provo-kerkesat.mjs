import assert from "node:assert/strict";
import { randomInt, randomUUID } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import { encode } from "next-auth/jwt";

const sql = neon(process.env.DATABASE_URL);
const base = "http://127.0.0.1:3001";
const trip = `test-${randomUUID()}`;
const ids = Array.from({ length: 4 }, (_, i) => `${randomInt(1000000000, 9999999999)}${i}`);
const [driver, other, a, b] = ids;
const cookies = new Map();
for (const id of ids) {
  const jwt = await encode({ token: { sub: id, name: "Profil prove" }, secret: process.env.NEXTAUTH_SECRET, maxAge: 600 });
  cookies.set(id, `next-auth.session-token=${jwt}`);
}

function call(path, id, body) {
  const headers = {};
  if (id) headers.Cookie = cookies.get(id);
  if (body) headers["Content-Type"] = "application/json";
  return fetch(base + path, { headers, ...(body && { method: "POST", body: JSON.stringify(body) }) });
}

const state = `/api/gjendja/${trip}`;
const star = `/api/preferimet/${trip}`;
const notifications = "/api/njoftimet";
try {
  for (const id of ids) {
    await sql`INSERT INTO profilet (github_id, emri, roli)
      VALUES (${id}, 'Profil prove', ${id === driver || id === other ? "shofer" : "udhetar"})`;
  }
  await sql`INSERT INTO udhetimet (id, nisja, destinacioni, ora, vendtakimi, vende, shofer_id)
    VALUES (${trip}, 'Provë', 'AAB', '08:15', 'Biblioteka', 1, ${driver})`;

  const initial = await (await call(star, a)).json();
  assert.deepEqual(initial, { ruajtur: false, numri: 0 });
  const favorites = await Promise.all([call(star, a, {}), call(star, a, {})]);
  for (const r of favorites) assert.deepEqual(await r.json(), { ruajtur: true, numri: 1 });
  assert.deepEqual(await (await call(star, a)).json(), { ruajtur: true, numri: 1 });
  console.log("Java 9: ruajtja, rileximi dhe dy klikime → vetëm një preferim.");

  const idsOfRequests = [];
  for (const actor of [a, b]) {
    const response = await call(state, actor, { veprimi: "kerko" });
    assert.equal(response.status, 201);
    idsOfRequests.push((await response.json()).id);
  }
  const before = await (await call(state, driver)).json();
  assert.equal(before.vende, 1);
  assert.equal(before.kerkesat.length, 2);
  assert.ok(before.kerkesat.every(k => k.status === "pending"));
  assert.equal((await (await call(state, a)).json()).kerkesat.length, 1);
  assert.equal((await (await call(state, other)).json()).kerkesat.length, 0);
  console.log("Java 10: kërkesat ruhen dhe leximet e ndara tregojnë vetëm të dhënat e lejuara.");

  const accept = (user, kerkesaId) => call(state, user, { veprimi: "accepted", kerkesaId });
  assert.equal((await accept(null, idsOfRequests[0])).status, 401);
  assert.equal((await accept(other, idsOfRequests[0])).status, 403);
  assert.equal((await accept(driver, "gabim")).status, 400);
  assert.deepEqual(await (await call(state, driver)).json(), before);
  console.log("Rasti 3: shoferi jopronar merr 403; kërkesat mbeten në pritje dhe vendi mbetet i lirë.");

  const results = await Promise.all(idsOfRequests.map(id => accept(driver, id)));
  assert.deepEqual(results.map(r => r.status).sort(), [200, 409]);
  const winnerIndex = results.findIndex(r => r.ok);
  const winner = [a, b][winnerIndex];
  const loser = [b, a][winnerIndex];
  const winningId = idsOfRequests[winnerIndex];
  const losingId = idsOfRequests[1 - winnerIndex];
  assert.equal((await accept(driver, winningId)).status, 200);
  assert.equal((await accept(driver, losingId)).status, 409);
  const after = await (await call(state, driver)).json();
  assert.equal(after.vende, 0, "Rasti 1: pranimi duhet të konsumojë vendin e lirë");
  assert.equal(after.kerkesat.find(k => k.id === winningId)?.status, "accepted");
  assert.equal(after.kerkesat.find(k => k.id === losingId)?.status, "pending");
  const pamjaEUdhetarit = await (await call(state, winner)).json();
  assert.equal(pamjaEUdhetarit.vende, 0);
  assert.equal(pamjaEUdhetarit.kerkesat.find(k => k.id === winningId)?.status, "accepted");
  console.log("Rasti 1: pronari merr 200; shoferi dhe udhëtari lexojnë pranim me 0 vende.");
  console.log("Rasti 2: kërkesa tjetër merr 409, mbetet në pritje dhe vendet mbeten 0.");
  console.log("Java 12: 400/401/403 lënë gjendjen të paprekur; gara jep 200 + 409; përsëritja lë 0 vende.");

  const list = await (await call(notifications, winner)).json();
  assert.equal(list.length, 1);
  assert.equal(list[0].kerkesa_id, winningId);
  assert.equal(list[0].read_at, null);
  assert.deepEqual(await (await call(notifications, loser)).json(), []);
  assert.equal((await call(notifications, loser, { id: list[0].id })).status, 404);
  const mark = await call(notifications, winner, { id: list[0].id });
  assert.equal(mark.status, 200);
  const { read_at } = await mark.json();
  assert.ok(read_at);
  assert.equal((await (await call(notifications, winner)).json())[0].read_at, read_at);
  console.log("Java 11: një njoftim personal për kërkesën e saktë; leximi ruhet.");
} finally {
  await sql.transaction([
    sql`DELETE FROM kerkesat WHERE trip_id = ${trip}`,
    sql`DELETE FROM preferimet WHERE trip_id = ${trip}`,
    sql`DELETE FROM udhetimet WHERE id = ${trip}`,
    sql`DELETE FROM profilet WHERE github_id = ANY(${ids}::text[])`,
  ]);
}
