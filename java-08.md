# Java 8 · Vendtakimi në telefon

## Çfarë ndërtova

Komponenti Vendtakimi ndahet mes detajeve të udhëtimit dhe faqes /java-08-test. Konfirmimi kopjon tekstin e pastruar. Vendndodhja lexohet vetëm pas klikimit dhe raportohet saktësia në metra.

## Provat që bëra

### Prova 1

Te faqja e provës pritet hapje pa leje, më pas sukses me vendndodhje fiktive dhe saktësi në metra.

Në Chrome pa ndërfaqe nuk pati thirrje gjatë hapjes. Pas klikimit, pozicioni i simuluar u shfaq me saktësi 37 m.

### Prova 2

Pas refuzimit ose skadimit të kohës pritet të mbarojë pritja dhe të mbetet fusha manuale.

Chrome simuloi kodet 1, 2 dhe 3 dhe mungesën e API-së. Pritja përfundoi dhe fusha manuale vazhdoi të punonte.

### Prova 3

Teksti vetëm me hapësira duhet të shfaqë gabim dhe të ruajë zgjedhjen e mëparshme. Skedarët nuk ruajnë koordinata reale.

Në provën me hapësira u shfaq gabimi dhe Biblioteka mbeti e konfirmuar. Parkingu pa konfirmim gjithashtu nuk e zëvendësoi. Komponenti shfaq vetëm saktësinë.

## Ku gjendet puna

`aplikacioni/src/components/Vendtakimi.tsx`, `aplikacioni/src/app/java-08-test/page.tsx`, `mobile-week08.json`.

## Çfarë mbetet për përmirësim

Vendtakimi mbetet në ekranin aktual dhe humbet me rifreskimin. /java-08-test punon me të dhëna fiktive dhe pa Neon.

## Ndihma nga AI

AI ndihmoi me parashikimin teknik, korrigjimin e etiketës, provat lokale dhe përgatitjen e raportit.

Për këtë javë, AI ndihmoi edhe me implementimin e kodit dhe hartimin e provave.

## Prova me një hyrje të re

- Hyrja që provova: Pas konfirmimit të Bibliotekës, fusha u plotësua me tri hapësira.
- Parashikimi im para klikimit: Do të shfaqej gabim dhe Biblioteka do të mbetej e konfirmuar.
- Çfarë pashë realisht: Në Chrome u shfaq gabimi i tekstit bosh dhe Biblioteka mbeti e konfirmuar.
- Skedari dhe funksioni që e shpjegojnë: `aplikacioni/src/components/Vendtakimi.tsx`, funksioni `konfirmo`.
- Çfarë kuptova ose korrigjova: `trim()` e kthen hyrjen me hapësira në tekst bosh. Funksioni kthehet para përditësimit të vendtakimit të konfirmuar.

Prova në Chrome u ekzekutua nga asistenti. Prova personale me kolegun mbetet për t’u bërë.
