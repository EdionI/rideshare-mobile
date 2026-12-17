import Link from "next/link";
import { notFound } from "next/navigation";
import { gjejUdhetimin } from "@/lib/udhetimet";
import { GabimDatabaze } from "@/components/GabimDatabaze";
import Kerkesat from "@/components/Kerkesat";

export const dynamic = "force-dynamic";

export default async function Kerkesa({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let udhetim;
  try { udhetim = await gjejUdhetimin(id); }
  catch { return <GabimDatabaze />; }
  if (!udhetim) notFound();

  return (
    <main id="permbajtja">
      <Link className="back-link" href={`/udhetimi/${id}`}>← Kthehu te detajet</Link>
      <h1>{udhetim.nisja} → {udhetim.destinacioni}</h1>
      <Kerkesat key={id} id={id} vende={udhetim.vende} />
    </main>
  );
}
