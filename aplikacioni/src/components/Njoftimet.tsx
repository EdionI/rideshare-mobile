"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { statuset, type Njoftimi } from "@/lib/gjendja";

export default function Njoftimet() {
  const router = useRouter();
  const [lista, setLista] = useState<Njoftimi[] | null>(null);
  const [mesazh, setMesazh] = useState("");
  const [toast, setToast] = useState("");
  const [pending, setPending] = useState(false);
  const lexuar = useRef(new Map<string, string>());
  const pare = useRef(new Set<string>());
  const nisur = useRef(false);

  useEffect(() => {
    const abort = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    let toastTimer: ReturnType<typeof setTimeout>;
    async function lexo() {
      let vazhdo = true;
      try {
        const r = await fetch("/api/njoftimet", { cache: "no-store", signal: abort.signal });
        if (r.status === 401) { vazhdo = false; return; }
        if (!r.ok) return;
        const rows: Njoftimi[] = await r.json();
        if (abort.signal.aborted) return;
        const teReja = rows.filter(row => !row.read_at && !pare.current.has(row.id));
        if (nisur.current && teReja.length) {
          setToast(teReja.length === 1 ? `Kërkesa ${teReja[0].kerkesa_id}: ${statuset[teReja[0].status]}.` : `${teReja.length} njoftime të reja.`);
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => setToast(""), 6000);
        }
        rows.forEach(row => pare.current.add(row.id));
        nisur.current = true;
        setLista(rows.map(row => ({ ...row, read_at: row.read_at ?? lexuar.current.get(row.id) ?? null })));
      } catch {
        // Pas një ndërprerjeje mbetet lista e fundit.
      } finally {
        if (vazhdo && !abort.signal.aborted) timer = setTimeout(lexo, 5000);
      }
    }
    void lexo();
    return () => { abort.abort(); clearTimeout(timer); clearTimeout(toastTimer); };
  }, []);

  async function hap(item: Njoftimi) {
    setPending(true);
    setMesazh("");
    try {
      if (!item.read_at) {
        const r = await fetch("/api/njoftimet", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: item.id }),
        });
        if (!r.ok) throw new Error();
        const { read_at } = await r.json();
        lexuar.current.set(item.id, read_at);
        setLista(rows => rows?.map(row => row.id === item.id ? { ...row, read_at } : row) ?? null);
      }
      router.push(`/udhetimi/${encodeURIComponent(item.trip_id)}/kerkesa#kerkesa-${item.kerkesa_id}`);
    } catch {
      setMesazh("Leximi nuk u konfirmua. Provo përsëri.");
    } finally {
      setPending(false);
    }
  }

  if (!lista) return null;
  return <aside className="detail-panel" aria-label="Njoftimet personale">
    <details>
      <summary>Njoftimet ({lista.filter(item => !item.read_at).length} të palexuara)</summary>
      {!lista.length && <p>Ende nuk ka njoftime.</p>}
      {lista.map(item => <p key={item.id}>
        <button type="button" disabled={pending} onClick={() => hap(item)}>
          Kërkesa {item.kerkesa_id} · {statuset[item.status]}{item.read_at ? "" : " · E palexuar"}
        </button>
      </p>)}
      <p role="status">{mesazh}</p>
    </details>
    <p role="status">{toast}</p>
  </aside>;
}
