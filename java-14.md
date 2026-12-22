# RideShare · Java 14

## Çfarë ndërtova

Shtova komandën `npm test` dhe kontrolle të veçanta për pranimin e vlefshëm, vendin e zënë dhe shoferin jopronar. Provat dërgojnë kërkesa te versioni i ndërtuar i RideShare dhe rilexojnë gjendjen nga Neon. Skripti përdor profile, udhëtime dhe kërkesa fiktive që i pastron në fund.

## Prova 1 · Testet dhe ndërtimi

Versioni i provuar lokalisht është `6f5489288901e4ff13f35ff29aa74d782404b43c`. `npm run build` kaloi. Pas nisjes me `npm run start -- --hostname 127.0.0.1 --port 3001`, `npm test` ekzekutoi `aplikacioni/scripts/provo-kerkesat.mjs`. Vendimi për të vazhduar me publikimin bazohet në verifikimin lokal.

| Rasti | Gjendja dhe veprimi | Pritshmëria | Rezultati pas rileximit | Niveli |
| --- | --- | --- | --- | --- |
| 1 · Pranimi i vlefshëm | Një vend i lirë. Pronari pranon një kërkesë në pritje. | HTTP 200, e pranuar, 0 vende | HTTP 200. Shoferi dhe udhëtari lexuan statusin e pranuar dhe 0 vende. Pranimi i përsëritur la 0 vende. | API lokale dhe Neon |
| 2 · Vendi i fundit është zënë | Dy kërkesa për një vend. Pas pranimit, riprovohet kërkesa tjetër. | HTTP 409, në pritje, 0 vende | HTTP 409. Kërkesa tjetër mbeti në pritje dhe vendet mbetën 0. | API lokale dhe Neon |
| 3 · Shoferi tjetër nuk ka leje | Shoferi jopronar provon pranimin kur ka një vend. | HTTP 403 dhe asnjë ndryshim | HTTP 403. Rileximi tregoi kërkesat në pritje dhe 1 vend. | API lokale dhe Neon |

Për të provuar se testi kap një rezultat të gabuar, simulova vetëm në skriptin lokal përgjigjen ku vendi mbetet 1 pas pranimit. Rasti 1 dështoi me `1 !== 0`. E hoqa simulimin dhe përsërita provat kundër përgjigjeve të vërteta të serverit. Kontrolli u kthye në sukses. Simulimi nuk u publikua.

## Prova 2 · Demonstrimi publik

Publikimi në Vercel pret autorizimin e llogarisë. Nuk ka ende URL publike ose rezultat për rezervimin në telefon.

## Prova 3 · Udhëzimet në README

Te [README](README.md) janë dosja `aplikacioni/`, instalimi me `npm ci`, ndërtimi me `npm run build`, nisja në portën 3001 dhe `npm test`. Emrat e konfigurimit janë `DATABASE_URL`, `GITHUB_ID`, `GITHUB_SECRET`, `NEXTAUTH_SECRET` dhe `NEXTAUTH_URL`.

## Kufizimet dhe hapi i ardhshëm

Provat lokale përdorën sesione testimi dhe Neon. Hyrja me GitHub në adresën publike dhe prova në telefon me dy sesione kërkojnë konfigurimin e publikimit.

## Përdorimi i AI

AI ndihmoi me parashikimin teknik, korrigjimin e etiketës, provat lokale dhe përgatitjen e raportit.

AI ndihmoi edhe me zgjerimin dhe ekzekutimin e testeve të integrimit. Prova personale në telefon mbetet për t’u bërë.
