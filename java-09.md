# Java 9 · Udhëtimet e preferuara

## Çfarë ndërtova

Butoni përditëson yllin dhe numrin gjatë pritjes. Preferimi i konfirmuar lexohet nga Neon përmes sesionit. Çifti i përdoruesit dhe udhëtimit është çelës unik.

## Provat që bëra

### Prova 1

Pas ruajtjes, GET duhet të kthejë preferimin edhe në një lexim të ri.

POST me sesion prove ruajti preferimin dhe GET i ri ktheu yllin e ruajtur me numrin 1.

### Prova 2

Nëse ruajtja nuk konfirmohet, ylli dhe numri duhet të rikthehen te gjendja e mëparshme.

Rikthimi është implementuar në degën e gabimit në komponent. Kjo degë nuk u provua në shfletues gjatë provës me Neon.

### Prova 3

Dy kërkesa për ruajtjen e të njëjtit udhëtim duhet të lënë vetëm një rresht.

Dy kërkesa paralele POST të të njëjtit profil kthyen numrin 1. Leximi vijues dha po të njëjtën gjendje.

## Ku gjendet puna

`Preferimi.tsx`, `api/preferimet/[id]/route.ts`, `schema-java09.sql`.

## Çfarë mbetet për përmirësim

Shtimi është i vetmi veprim për preferimet. Një përgjigje e humbur mund të verifikohet me rifreskim ose me një riprovë.

## Ndihma nga AI

AI ndihmoi me parashikimin teknik, korrigjimin e etiketës, provat lokale dhe përgatitjen e raportit.

Për këtë javë, AI ndihmoi edhe me implementimin e kodit dhe hartimin e provave.
