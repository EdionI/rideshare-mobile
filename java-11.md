# Java 11 · Përgjigjja bëhet njoftim

## Çfarë ndërtova

Përgjigjja krijon një njoftim për udhëtarin në të njëjtin shkrim. Leximi periodik kthen historinë personale dhe një mesazh për ID-të e reja.

## Provat që bëra

### Prova 1

Pranimi duhet të krijojë një njoftim të palexuar për kërkesën përkatëse vetëm për marrësin.

API-ja ktheu një njoftim të palexuar me ID-në e kërkesës së pranuar për udhëtarin fitues. Udhëtari tjetër mori listë bosh.

### Prova 2

Hapja duhet të ruajë read_at dhe të çojë te kërkesa e saktë. Numri i palexuar ulet pas konfirmimit.

Shënimi si i lexuar nga marrësi u ruajt dhe u konfirmua në leximin tjetër. Për përdoruesin tjetër serveri ktheu 404. Lidhja e ekranit përdor ID-në e kërkesës.

### Prova 3

Rileximi dhe përgjigjja e përsëritur nuk duhet të krijojnë njoftime të tjera për të njëjtën kërkesë.

Pas ripranimit të së njëjtës kërkesë, leximi ktheu vetëm një njoftim. Sjellja e mesazhit dhe klikimi në telefon mbeten për demonstrim.

## Ku gjendet puna

`Njoftimet.tsx`, `api/njoftimet/route.ts`, `schema-java10-12.sql`.

## Çfarë mbetet për përmirësim

Njoftimet shfaqen brenda aplikacionit. Rrjedha nuk përdor Web Push.

## Ndihma nga AI

AI ndihmoi me parashikimin teknik, korrigjimin e etiketës, provat lokale dhe përgatitjen e raportit.

Për këtë javë, AI ndihmoi edhe me implementimin e kodit dhe hartimin e provave.
