import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Pwa from "@/components/Pwa";
import Njoftimet from "@/components/Njoftimet";

export const metadata: Metadata = {
  title: "RideShare · Udhëtimet për AAB",
  description: "Projekt mësimor AAB me udhëtime fiktive, kërkesa dhe njoftime.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sq">
      <body>
        <a className="skip-link" href="#permbajtja">Kalo te përmbajtja</a>
        <header className="site-header">
          <Link className="brand" href="/" aria-label="RideShare, faqja kryesore"><span className="brand-mark" aria-hidden="true">R</span>RideShare<span className="brand-aab">/ AAB</span></Link>
          <Link className="panel-link" href="/panel">Hyr / Paneli im</Link>
        </header>
        <Pwa />
        <Njoftimet />
        {children}
        <footer className="site-footer">Të dhëna fiktive · Projekt mësimor</footer>
      </body>
    </html>
  );
}
