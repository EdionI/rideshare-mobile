# Java 10 · Dy ekrane, një gjendje

## Çfarë ndërtova

Udhëtari dërgon kërkesën në Neon. Shoferi pronar merr kërkesat nga një lexim periodik çdo pesë sekonda dhe mund të përgjigjet. Vendet ndryshojnë në pranim.

## Provat që bëra

### Prova 1

Pas kërkesës, shoferi duhet ta marrë me statusin Në pritje dhe numrin e pandryshuar të vendeve.

Skripti dërgoi dy kërkesa nga profile të ndryshme fiktive. API-ja e shoferit pronar i ktheu të dyja. Udhëtari pa vetëm të vetën. Vendi i lirë mbeti 1.

### Prova 2

Pas pranimit, shoferi dhe udhëtari duhet të lexojnë statusin e ri dhe një vend më pak.

Pas pranimit, dy lexime të autorizuara kthyen 0 vende. Pranimi i përsëritur nuk uli vendet. U përdorën sesione prove të ndara në API.

### Prova 3

Kur dështon leximi, ekrani duhet të mbajë kopjen e fundit dhe ta shënojë si të vjetër. Pas rilidhjes duhet të marrë një kopje të re.

Ndërprerja dhe rilidhja janë trajtuar në ciklin e leximit. Prova me dy dritare dhe ndërprerje rrjeti mbetet për demonstrim.

## Ku gjendet puna

`Kerkesat.tsx`, `api/gjendja/[id]/route.ts`, `schema-java10-12.sql`.

## Çfarë mbetet për përmirësim

Përditësimi varet nga intervali dhe rrjeti. Prova e API-së dhe prova me dy shfletues janë të ndara.

## Ndihma nga AI

AI ndihmoi me parashikimin teknik, korrigjimin e etiketës, provat lokale dhe përgatitjen e raportit.

Për këtë javë, AI ndihmoi edhe me implementimin e kodit dhe hartimin e provave.

## Përgatitja e provës

`provo-kerkesat.mjs` krijoi një udhëtim të përkohshëm me një vend dhe katër profile fiktive. Sesionet e provës u përdorën vetëm lokalisht.

## Prova me kolegun

Provat e automatizuara u ekzekutuan nga asistenti. Demonstrimi me kolegun mbetet për t’u bërë.
