# Sveriges AI-energibalans

> **Uppgift:** Bygg en modern, saklig och interaktiv webbaserad data-dashboard på svenska med titeln **"AI:s energiparadox i Sverige och Norden – Beslutsunderlag för politiker inför 2035"**.
>
> **Målgrupp & ton:** Politiska beslutsfattare och tjänstemän utan tung teknisk bakgrund. Stilen ska vara ren, nordiskt avskalad, lättläst och helt fri från partipolitiska slagord eller kommersiellt säljsnack (tänk offentligt beslutsunderlag / analysportal).
>
> **VIKTIG REGEL OM DATA:** Använd **endast** de siffror, exempel, osäkerheter och källor som står i denna prompt. Hitta aldrig på egna siffror, procenttal eller källhänvisningar. Varje siffra i gränssnittet ska ha en tydlig märkning om datatyp (**Uppmätt**, **Estimat**, **Modellerat** eller **Prognos**), samt en **hover-tooltip (och klickbar inforuta)** som visar exakt källa (organisation, dokumenttitel, år och länk).
>
> **Struktur & interaktiva funktioner:**
> Skapa en tydlig topp- eller sidomeny med 4 huvudvyer + en sökbar källmodal:
>
> **1. Översikt: Energiparadoxen (El, Vatten & Värme)**
> Visa nyckeltal och interaktiva diagram (med hover-källor) för den globala och svenska bilden:
> * **Global elanvändning (datacenter):** 415 TWh (2024, Estimat, ca 1,5 % av världens el) → 485 TWh (2025, Estimat) → 945–950 TWh (2030, Prognos, osäkerhetsspann 833–1 637 TWh). Källa: IEA (*Energy and AI* 2025 & *Key Questions on Energy and AI* 2026).
> * **Sverige – extrem prognososäkerhet:** 2,8–3,2 TWh (2022, Estimat, ca 2,3 % av elanvändningen, Källa: RISE/Energimyndigheten ER 2023:04). Svenska kraftnäts (LMA2026) prognos för 2050 spretar mellan tre scenarier: **8,8 TWh** (låg), **27,1 TWh** (mellan) och **40,9 TWh** (hög). Visa detta som ett interaktivt jämförelsediagram!
> * **Svenska nätkön & effektpaus:** 7 150 MW tilldelad kapacitet fram till 2035, men **26 700 MW i kö** (varav 3 750 MW är datacenter som vill starta 2031–2035) – större än Sveriges högsta effektuttag (~25 000 MW). Den 3 december 2026 pausade Svenska kraftnät besked om nya anslutningar ≥ 50 MW till 30 juni 2027. Källa: Svenska kraftnät (dec 2026).
> * **Vatten:** Globalt ca 560 miljarder liter/år (2023, Estimat, varav ca 25 % direkt kylning och ca 65 % indirekt via elproduktion), prognos ca 1 200 miljarder liter/år 2030 (IEA 2025). EU-snitt WUE: **0,58 m³/MWh** (spann 0,07–1,28, Uppmätt, COM(2026) 500).
> * **Värmeåtervinning (den största outnyttjade resursen):** 70–80 % av värmen är tekniskt återvinningsbar (LBNL/NAE 2026), men bara **1,8 %** återanvänds i EU (endast 67 av 770 rapporterande anläggningar, COM(2026) 500). I Sverige används >4,5 TWh restvärme i fjärrvärme (2023) mot en bedömd potential på ca 22 TWh/år (Energiforsk 2025/2026).
>
> **2. Fem dokumenterade AI-fall (Filtrerbar utforskare)**
> Gör en filtrerbar kort- och jämförelsevy där användaren kan filtrera på **Område** (*Alla*, *Elnät*, *Förnybar energi*, *Fastigheter*, *Datacenter*) och **Evidensnivå** (*Uppmätt*, *Modellerat/Simulerat*):
> * **Fall 1 – Elnät (Göteborg Energi):** Maskininlärning på elkvalitetsdata, 14 dagars prognoshorisont. Resultat: **97 % precision, 29 % känslighet** (förutsäger nästan 1/3 av oplanerade avbrott med få falsklarm). Typ: *Efterhandsvalidering på historiska data (2017–2021)*. Infrastruktur: mätare, historisk avbrottsdata, integration till driftcentral. Källa: Energiforsk rapport 2022:889.
> * **Fall 2 – Elnät (Svenska kraftnät):** Automatiserad balansering på 15 min (införd 4 mars 2025) och ML-prognoser. Resultat: förkvalificerad volym mFRR ökade **+95 % i SE3 och +285 % i SE4** (dec 2024–mars 2026), färre pristoppar >1 000 EUR/MWh. Typ: *Driftdata/marknadsstatistik (kan ej tillskrivas AI ensamt)*. Källa: Svenska kraftnät (4 mars 2026 & forskningsrapport 2026).
> * **Fall 3 – Förnybar energi (EU-projektet Smart4RES):** ML + väderensembler & all-sky-kameror. Resultat: **9–12 %** bättre solprognos och **7–9 %** bättre vindprognos (≤30 min); **>85 %** färre lastavbrott i simulering. Typ: *Modellerat i testmiljö*. Källa: EU-kommissionen CORDIS, projekt 864337 (2023).
> * **Fall 4 – Fastigheter (Göteborg / Stena Fastigheter):** Modellprediktiv styrning (MPC) med digital tvilling. Resultat: **11,0 ± 1,9 kWh/m² och år** (~20 % lägre uppvärmningsenergi) mot 6,1 kWh/m² (~9 %) med enklare styrning. Typ: *Uppmätt fältförsök* (Chalmers/CIT Renergy, Olsson m.fl., *Energies* 2026). *(Notera även som jämförelse: KTH i Uppsala/Juvelen uppmätte 13,2 % lägre värmeenergi, samt en tysk fältstudie av värmepumpar visade 8–11 % elbesparing / 23 kg CO₂ per byggnad och säsong, Frison m.fl. 2026).*
> * **Fall 5 – Datacenter (EU-projektet ECO-Qube):** AI-styrd kylning och lastflytt (<250 kW). Resultat: **6–7 %** lägre årsenergi, **34–35 %** lägre kylenergi, **8,99–9,79 %** bättre PUE. Typ: *Modellerat*. Källa: EU-kommissionen CORDIS, projekt 956059 (2024). *(Notera att svensk forskning vid RISE ICE i Luleå / Lunds universitet visat lovande resultat i testmiljö, Heimerson m.fl. 2021/2022, men att fullskaliga europeiska mätningar saknas i oberoende källor).*
>
> **3. Osäkerheter & kunskapsluckor (Källkritisk panel)**
> Visa tydligt i en interaktiv tabell eller kortvy vad beslutsfattare *inte* kan utläsa i dag:
> * Ingen svensk officiell statistik särredovisar datacenter (alla svenska siffror är estimat/prognoser).
> * Ingen offentlig aggregerad mätning av datacenters vattenanvändning i Sverige.
> * Inget av de fem AI-fallen redovisar en oberoende uppmätt utsläppsminskning i ton CO₂ (effekten är indirekt via el- och värmebehov).
> * Olika enheter mellan fallen (precision %, MWh/%, kWh/m², PUE) gör att potentialen inte kan summeras rakt av.
>
> **4. Fyra konkreta politiska beslut fram till 2035**
> Presentera som fyra klickbara beslutskort med *Vad*, *Varför (kopplat till siffrorna)* och *Vad det kräver i praktiken*:
> 1. **Gör elanslutning villkorad:** Lagkrav för anslutningar ≥ 50 MW att bidra med produktion, lagring eller flexibilitet/begränsning vid ansträngda lägen.
> 2. **Gör värmeåtervinning till villkor:** Krav vid tillståndsprövning där fjärrvärme finns och kommunalt planinstrument för lokalisering (kopplat till 1,8 %-siffran).
> 3. **Bygg mätningen först:** Obligatorisk månadsmätning och offentlig statistik för datacenter från 1 MW (el, vatten, återvunnen värme) via Energimyndigheten och SCB.
> 4. **Sätt minimikrav på el och vatten:** Tak för PUE och WUE i nivå med bästa teknik (EU-snitt PUE 1,36 / WUE 0,58 vs bästa <1,2 / <0,1).
>
> **5. Källförteckning:** Lägg till en knapp/flik för "Fullständig källförteckning" med klickbara länkar till alla ovan nämnda myndigheter och studier.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/181aea05-34dc-4943-b331-3d4e85940225).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
