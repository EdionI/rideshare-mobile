import { Suspense } from "react";
import { KartaUdhetimi } from "@/components/KartaUdhetimi";
import { lexoUdhetimet, type Udhetim } from "@/lib/udhetimet";

export const dynamic = "force-dynamic";

async function ListaUdhetimeve() {
  let udhetimet: Udhetim[];
  try { udhetimet = await lexoUdhetimet(); }
  catch {
    return <section className="notice" role="alert">
      <p>Lista nuk u lexua. Nuk u lidhëm me databazën.</p>
      <a href="/" className="action">Provo përsëri</a>
    </section>;
  }

  return <>
    <div className="list-heading"><h2>Nisjet e disponueshme</h2><span>{udhetimet.length} udhëtime · Burimi: Neon</span></div>
    {udhetimet.length === 0 ? <p className="notice" role="status">Nuk ka udhëtime për momentin.</p> : <div className="trip-list">{udhetimet.map((udhetim) => <KartaUdhetimi key={udhetim.id} udhetim={udhetim} />)}</div>}
    <aside className="notice"><strong>Si funksionon?</strong> Hap detajet dhe dërgo kërkesën. Vendi rezervohet pasi shoferi ta pranojë kërkesën.</aside>
  </>;
}

export default function Home() {
  return (
    <main id="permbajtja">
      <p className="eyebrow">SË BASHKU DREJT KAMPUSIT</p>
      <h1>Udhëtimet për AAB<span className="accent">.</span></h1>
      <p className="intro">Zgjidh nisjen që të përshtatet. Lexo detajet para se të kërkosh një vend.</p>
      <Suspense fallback={<div className="list-loading"><p className="notice" role="status">Po ngarkohen udhëtimet…</p></div>}>
        <ListaUdhetimeve />
      </Suspense>
    </main>
  );
}
