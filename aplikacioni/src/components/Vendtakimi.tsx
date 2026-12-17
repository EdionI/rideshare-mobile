"use client";

import { useState } from "react";

const mesazhet = {
  idle: "",
  loading: "Po kërkojmë vendndodhjen…",
  success: "Pozicioni u mor.",
  denied: "Leja u refuzua. Shkruaj vendtakimin vetë.",
  timeout: "Koha mbaroi. Provo sërish ose shkruaj vendtakimin.",
  unavailable: "Vendndodhja nuk është e disponueshme. Shkruaj vendtakimin vetë.",
};

export default function Vendtakimi() {
  const [draft, setDraft] = useState("");
  const [confirmed, setConfirmed] = useState("");
  const [error, setError] = useState("");
  const [state, setState] = useState<keyof typeof mesazhet>("idle");
  const [accuracy, setAccuracy] = useState<number | null>(null);

  function konfirmo() {
    const value = draft.trim();
    if (!value) {
      setError("Shkruaj vendtakimin përpara konfirmimit.");
      return;
    }
    setError("");
    setConfirmed(value);
  }

  function lexo() {
    setAccuracy(null);
    if (!navigator.geolocation) {
      setState("unavailable");
      return;
    }
    setState("loading");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setAccuracy(Math.round(coords.accuracy));
        setState("success");
      },
      ({ code }) => {
        if (code === 1) setState("denied");
        else if (code === 3) setState("timeout");
        else setState("unavailable");
      },
      { timeout: 10000 },
    );
  }

  return (
    <section className="detail-panel">
      <h2>Vendtakimi yt</h2>
      <label htmlFor="meeting-input">Shkruaj vendtakimin</label>
      <input id="meeting-input" data-testid="meeting-input" value={draft} onChange={event => setDraft(event.target.value)} />
      <button className="action" type="button" data-testid="confirm-meeting" onClick={konfirmo}>Konfirmo në telefon</button>
      <p data-testid="meeting-error" aria-live="polite">{error}</p>
      <p>Vendtakimi i konfirmuar <strong data-testid="confirmed-meeting">{confirmed}</strong></p>
      <button className="action" type="button" data-testid="locate-me" onClick={lexo} disabled={state === "loading"}>Përdor vendndodhjen time</button>
      <p data-testid="location-status" data-state={state} role="status">{mesazhet[state]}</p>
      <p data-testid="location-accuracy">{accuracy === null ? "" : `Saktësia rreth ${accuracy} m`}</p>
    </section>
  );
}
