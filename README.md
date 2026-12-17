# TNC 640 Klartext editor

Webová aplikácia na písanie NC programov v dialógovom jazyku Klartext pre riadenie HEIDENHAIN TNC 640, prispôsobená aj na mobil.

**Otvoriť:** https://luckaierik-cpu.github.io/tnc640-klartext/

## Funkcie
- Vkladanie blokov cez softklávesy a formuláre: dráhy (L, C, CR, CT, LP, CP, RND, CHF), APPR/DEP, TOOL CALL, cykly (vŕtanie, závity, kapsy, SL kontúry, vzory, transformácie, snímanie), LBL, Q-parametre
- Kontrola programu (chyby a upozornenia)
- 3D simulácia: obrobok s úberom materiálu, farba podľa hĺbky, model nástroja, korekcia polomeru RL/RR
- Import a export súborov `.H` (ASCII, CRLF), ktoré sa dajú preniesť na stroj cez sieť

## Offline a inštalácia na plochu
Po prvom otvorení sa aplikácia aj s 3D knižnicou uloží do zariadenia (service worker) a funguje bez internetu. V Chrome na Androide: menu ⋮ → **Inštalovať aplikáciu** / **Pridať na plochu**. Na iPhone v Safari: Zdieľať → **Pridať na plochu**. Keď je signál, nová verzia sa stiahne automaticky.

## Ukladanie
Programy sa ukladajú v prehliadači (localStorage), na každom zariadení zvlášť. Dôležité programy si zálohujte exportom do súboru `.H`.

## Vývoj
Zdrojové súbory sú v `src/`, knižnica three.js r128 (MIT) v `lib/`. Po úprave spustite `./build.sh`, ktorý zostaví `index.html`.

Simulácia slúži len ako orientačná kontrola a nenahrádza simuláciu priamo na stroji.
