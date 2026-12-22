# RideShare · Java 13

## Pika e nisjes

- Faqja ishte `http://127.0.0.1:3001/`, lista publike e udhëtimeve fiktive nga Neon.
- U përdor Lighthouse 13.7.0 me Chrome 159 në profilin Mobile, 412 × 823. Gjashtë matjet u bënë në Windows me të njëjtin profil të simuluar të rrjetit dhe ngadalësim CPU 4×.
- Të dy versionet u ndërtuan me `npm run build` dhe u nisën me `npm run start` në të njëjtën adresë. Çdo auditim nisi me profil të veçantë të shfletuesit dhe me rivendosjen standarde të cache-it.
- Në versionin fillestar, kërkesa nga Neon bllokonte HTML-në e faqes kryesore. Parashikimi ishte që ndarja e listës nga hyrja e faqes do ta shkurtonte pritjen për përmbajtjen e parë.

## Matjet

| Versioni | Commit | Metrika | Matja 1 | Matja 2 | Matja 3 | Mediana |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| Para | `7379a5c` | LCP i simuluar, s | 0,665 | 0,687 | 0,687 | 0,687 |
| Pas | `b956987` | LCP i simuluar, s | 0,762 | 0,757 | 0,757 | 0,757 |
| Para | `7379a5c` | Përgjigjja e serverit, ms | 2089 | 58 | 55 | 58 |
| Pas | `b956987` | Përgjigjja e serverit, ms | 55 | 6 | 6 | 6 |
| Para | `7379a5c` | CLS | 0 | 0 | 0 | 0 |
| Pas | `b956987` | CLS | 0 | 0 | 0 | 0 |

## Ndryshimi

Te `aplikacioni/src/app/page.tsx` leximi nga Neon kaloi brenda komponentit `ListaUdhetimeve`, të mbështjellë me `Suspense`. Titulli dhe navigimi dërgohen menjëherë. Lista shfaq një mesazh pritjeje derisa të mbërrijnë të dhënat. `globals.css` rezervon hapësirë gjatë pritjes. Teksti i vjetër për simulimin u korrigjua për të përshkruar rezervimin pas pranimit nga shoferi.

Mediana e përgjigjes së serverit ra me 52 ms. Mediana e LCP-së së simuluar u rrit me rreth 70 ms. Në të dy versionet, elementi i LCP-së ishte paragrafi hyrës. Ndryshimi lejoi që HTML-ja të mbërrinte përpara listës së Neon-it. Gjatë auditimit ky rezultat nuk u shoqërua me përmirësim të LCP-së. Leximi i parë nga Neon dhe koha e serverit lokal luhatën matjet. Të gjashtë auditimet dhanë paralajmërim për kufirin e kohës. Vlerat u nxorën nga raportet dhe duhen lexuar me këtë kufizim.

Provat nga Lighthouse gjenden te [matjet para](provat/java-13/para.json), [matjet pas](provat/java-13/pas.json), [pamja para](provat/java-13/para.jpg) dhe [pamja pas](provat/java-13/pas.jpg).

## Rasti 1 · Lista mbërrin më shpejt

Prova HTTP konfirmoi se fragmenti i parë përmbante titullin dhe mesazhin e pritjes. Fragmentet pasuese sollën listën nga Neon dhe lidhjen për udhëtimin 2. Faqja e detajeve u hap me status 200 dhe lidhja për kërkesat ishte e pranishme. Lista e këtij versioni shfaq të gjitha nisjet.

## Rasti 2 · Pamja mbetet e qëndrueshme

CLS mbeti 0 në të gjashtë matjet. Pamjet e Chrome në emulim mobile treguan kartat dhe butonat brenda gjerësisë së ekranit.

## Rasti 3 · Optimizimi ruan saktësinë

Skripti `aplikacioni/scripts/provo-kerkesat.mjs` krijoi në Neon një udhëtim fiktiv me një vend dhe dy kërkesa. Dy pranime paralele nga shoferi pronar kthyen 200 dhe 409. Pas rileximit, shoferi dhe udhëtari i pranuar panë 0 vende. Pranimi i përsëritur e la numrin në 0 dhe njoftimi mbeti i vetëm. Llogaria tjetër nuk pa kërkesat private dhe mori 403 kur provoi të pranonte. Rreshtat e provës u pastruan.

## Kufizimet

Matjet janë nga Chrome me emulim mobile dhe nga serveri lokal. Prova në telefon fizik dhe demonstrimi me dy pajisje mbeten për t’u bërë.

## Dorëzimi

Kodi i matur dhe provat janë në repository-n RideShare Mobile. Dorëzimi regjistrohet te formulari i Javës 13 në GitHub.

## Ndihma nga AI

AI ndihmoi me parashikimin teknik, korrigjimin e etiketës, provat lokale dhe përgatitjen e raportit.

AI ndihmoi edhe me ndryshimin në kod dhe ekzekutimin e auditimeve.
