"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Gjendja = { ruajtur: boolean; numri: number };

export default function Preferimi({ id }: { id: string }) {
  const [gjendja, setGjendja] = useState<Gjendja | null>(null);
  const [mesazh, setMesazh] = useState("");
  const [pending, setPending] = useState(false);
  const url = `/api/preferimet/${encodeURIComponent(id)}`;

  useEffect(() => {
    const abort = new AbortController();
    fetch(url, { cache: "no-store", signal: abort.signal })
      .then(async r => {
        const data = await r.json();
        if (r.ok) setGjendja(data);
        else setMesazh(data.error);
      })
      .catch(() => { if (!abort.signal.aborted) setMesazh("Preferimet nuk u lexuan."); });
    return () => abort.abort();
  }, [url]);

  async function ruaj() {
    if (!gjendja || gjendja.ruajtur || pending) return;
    const para = gjendja;
    setGjendja({ ruajtur: true, numri: para.numri + 1 });
    setPending(true);
    setMesazh("Po ruhet…");
    try {
      const r = await fetch(url, { method: "POST" });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error);
      setGjendja(data);
      setMesazh("U ruajt në të preferuara.");
    } catch {
      setGjendja(para);
      setMesazh("Ruajtja nuk u konfirmua. Provo sërish.");
    } finally {
      setPending(false);
    }
  }

  return <section className="detail-panel">
    <h2>Të preferuarat</h2>
    {gjendja && <button className="action" type="button" onClick={ruaj} disabled={pending || gjendja.ruajtur}>
      {gjendja.ruajtur ? "★ E preferuar" : "☆ Ruaj si të preferuar"} ({gjendja.numri})
    </button>}
    <p role="status">{mesazh}</p>
    {!gjendja && <Link href="/panel">Hap panelin e hyrjes</Link>}
  </section>;
}
