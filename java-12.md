# Java 12 · Një vend, një pranim i sigurt

## Çfarë ndërtova

Serveri verifikon sesionin dhe identitetin e shoferit. Funksioni SQL bllokon rreshtin e udhëtimit dhe ruan bashkë përgjigjen, vendet dhe njoftimin.

## Provat që bëra

### Prova 1

Pronari duhet ta pranojë kërkesën një herë. Përsëritja e së njëjtës ID nuk konsumon një vend tjetër.

Rileximi pas pranimit dhe përsëritjes dha një kërkesë të pranuar dhe zero vende të lira.

### Prova 2

Pa hyrje pritet 401, me shofer tjetër 403 dhe me ID të pavlefshme 400. Vendet dhe statuset nuk ndryshojnë.

Skripti mori 401 pa sesion, 403 për shoferin jopronar dhe 400 për ID të pavlefshme. Vendi mbeti i lirë deri te pranimi nga pronari.

### Prova 3

Dy pranime paralele për një vend duhet të japin një sukses dhe një konflikt, me vetëm një kërkesë të pranuar.

Dy kërkesa paralele kthyen 200 dhe 409. Rileximi konfirmoi një pranim dhe 0 vende. Njoftimi i vetëm i përkiste udhëtarit të pranuar.

## Ku gjendet puna

`api/gjendja/[id]/route.ts`, `schema-java10-12.sql`, `scripts/provo-kerkesat.mjs`.

## Çfarë mbetet për përmirësim

Skripti i provave përdor vetëm rreshta fiktivë dhe i pastron kur përfundon.

## Ndihma nga AI

AI ndihmoi me parashikimin teknik, korrigjimin e etiketës, provat lokale dhe përgatitjen e raportit.

Për këtë javë, AI ndihmoi edhe me implementimin e kodit dhe hartimin e provave.

## Përgatitja e provës

U përdor një udhëtim fiktiv me një vend, një shofer pronar, një shofer tjetër dhe dy udhëtarë. Skripti realizoi kërkesat paralele kundër aplikacionit lokal dhe databazës Neon.
