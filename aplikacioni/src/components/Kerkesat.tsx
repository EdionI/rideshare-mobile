"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { statuset, type Gjendja } from "@/lib/gjendja";

export default function Kerkesat({ id, vende }: { id: string; vende: number }) {
  const [gjendja, setGjendja] = useState<Gjendja | null>(null);
  const [eVjeter, setEVjeter] = useState(false);
  const [pending, setPending] = useState(false);
  const [mesazh, setMesazh] = useState("");
  const [lexim, setLexim] = useState(0);
  const url = `/api/gjendja/${encodeURIComponent(id)}`;

  useEffect(() => {
    const abort = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    async function rifresko() {
      try {
        const response = await fetch(url, { cache: "no-store", signal: abort.signal });
        if (!response.ok) throw new Error();
        const data: Gjendja = await response.json();
        if (!abort.signal.aborted) {
          setGjendja(data);
          setEVjeter(false);
        }
      } catch {
        if (!abort.signal.aborted) setEVjeter(true);
      } finally {
        if (!abort.signal.aborted) timer = setTimeout(rifresko, 5000);
      }
    }
    void rifresko();
    return () => { abort.abort(); clearTimeout(timer); };
  }, [url, lexim]);

  async function vepro(veprimi: string, kerkesaId?: string) {
    setPending(true);
    setMesazh("");
    try {
      const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ veprimi, kerkesaId }),
      });
      const data = await r.json();
      setMesazh(r.ok ? "Veprimi u ruajt." : data.error);
    } catch {
      setMesazh("Përgjigjja nuk mbërriti. Kontrollo gjendjen pas rilidhjes.");
    } finally {
      setLexim(n => n + 1);
      setPending(false);
    }
  }

  return <section className="detail-panel">
    <h2>Kërkesat për vend</h2>
    <p aria-live="polite">Vende të lira: {gjendja?.vende ?? vende}</p>
    {eVjeter && <p role="status">Lidhja me serverin mungon. Po shfaqet gjendja e fundit.</p>}
    {gjendja?.udhetar && gjendja.kerkesat.length === 0 && <button className="action" type="button" disabled={pending || eVjeter || gjendja.vende === 0} onClick={() => vepro("kerko")}>Kërko vend</button>}
    {gjendja && !gjendja.pronar && !gjendja.udhetar && !gjendja.kerkesat.length && <Link href="/panel">Hap panelin dhe kontrollo rolin</Link>}
    {gjendja?.pronar && !gjendja.kerkesat.length && <p>Ende nuk ka kërkesa.</p>}
    {gjendja?.kerkesat.map(k => <section key={k.id} id={`kerkesa-${k.id}`}>
      <p><strong>Kërkesa {k.id}</strong> · {k.emri} · {statuset[k.status]}</p>
      {gjendja.pronar && k.status === "pending" && <>
        <button className="action" type="button" disabled={pending || eVjeter || gjendja.vende === 0} onClick={() => vepro("accepted", k.id)}>Prano</button>
        <button className="action" type="button" disabled={pending || eVjeter} onClick={() => vepro("rejected", k.id)}>Refuzo</button>
      </>}
    </section>)}
    <p role="status">{mesazh}</p>
  </section>;
}
