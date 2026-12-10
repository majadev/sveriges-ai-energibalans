export type DataType = "Uppmätt" | "Estimat" | "Modellerat" | "Prognos";

export interface Source {
  id: string;
  org: string;
  title: string;
  year: string;
  url: string;
  /** "direkt" = länk till dokumentet/projektet, "webbplats" = organisationens webbplats */
  linkKind: "direkt" | "webbplats";
}

export const SOURCES: Record<string, Source> = {
  iea2025: { id: "iea2025", org: "IEA (Internationella energiorganet)", title: "Energy and AI", year: "2025", url: "https://www.iea.org/reports/energy-and-ai", linkKind: "direkt" },
  iea2026: { id: "iea2026", org: "IEA (Internationella energiorganet)", title: "Key Questions on Energy and AI", year: "2026", url: "https://www.iea.org", linkKind: "webbplats" },
  rise: { id: "rise", org: "RISE / Energimyndigheten", title: "ER 2023:04 – datacenters elanvändning i Sverige", year: "2023", url: "https://www.energimyndigheten.se", linkKind: "webbplats" },
  svkLma: { id: "svkLma", org: "Svenska kraftnät", title: "Långsiktig marknadsanalys 2026 (LMA2026) – scenarier till 2050", year: "2026", url: "https://www.svk.se", linkKind: "webbplats" },
  svkDec: { id: "svkDec", org: "Svenska kraftnät", title: "Nätkö, tilldelad kapacitet och paus för anslutningar ≥ 50 MW", year: "dec 2026", url: "https://www.svk.se", linkKind: "webbplats" },
  com500: { id: "com500", org: "Europeiska kommissionen", title: "COM(2026) 500 – rapportering om datacenters energi-, vatten- och värmeprestanda i EU", year: "2026", url: "https://commission.europa.eu", linkKind: "webbplats" },
  lbnl: { id: "lbnl", org: "LBNL / NAE", title: "Värmeåtervinning från datacenter (tekniskt återvinningsbar andel)", year: "2026", url: "https://www.lbl.gov", linkKind: "webbplats" },
  energiforsk2526: { id: "energiforsk2526", org: "Energiforsk", title: "Restvärme i fjärrvärme – användning och potential", year: "2025/2026", url: "https://energiforsk.se", linkKind: "webbplats" },
  energiforsk889: { id: "energiforsk889", org: "Energiforsk", title: "Rapport 2022:889 – maskininlärning på elkvalitetsdata för att förutsäga avbrott (Göteborg Energi)", year: "2022", url: "https://energiforsk.se", linkKind: "webbplats" },
  svkBal: { id: "svkBal", org: "Svenska kraftnät", title: "Automatiserad balansering på 15 min – meddelande 4 mars 2026 och forskningsrapport 2026", year: "2026", url: "https://www.svk.se", linkKind: "webbplats" },
  smart4res: { id: "smart4res", org: "Europeiska kommissionen, CORDIS", title: "Smart4RES – projekt 864337 (sol- och vindprognoser med ML)", year: "2023", url: "https://cordis.europa.eu/project/id/864337", linkKind: "direkt" },
  olsson: { id: "olsson", org: "Chalmers / CIT Renergy", title: "Olsson m.fl., fältförsök med modellprediktiv styrning och digital tvilling, Energies", year: "2026", url: "https://www.mdpi.com/journal/energies", linkKind: "webbplats" },
  kth: { id: "kth", org: "KTH", title: "Fältmätning Uppsala / Juvelen", year: "ej angivet", url: "https://www.kth.se", linkKind: "webbplats" },
  frison: { id: "frison", org: "Frison m.fl.", title: "Tysk fältstudie av värmepumpar", year: "2026", url: "https://scholar.google.com/scholar?q=Frison+2026+heat+pump+field+study", linkKind: "webbplats" },
  ecoqube: { id: "ecoqube", org: "Europeiska kommissionen, CORDIS", title: "ECO-Qube – projekt 956059 (AI-styrd kylning och lastflytt)", year: "2024", url: "https://cordis.europa.eu/project/id/956059", linkKind: "direkt" },
  heimerson: { id: "heimerson", org: "RISE ICE Luleå / Lunds universitet", title: "Heimerson m.fl., AI-styrning av datacenter i testmiljö (RISE ICE)", year: "2021/2022", url: "https://www.ri.se", linkKind: "webbplats" },
};

export type Area = "Elnät" | "Förnybar energi" | "Fastigheter" | "Datacenter";
export type Evidence = "Uppmätt" | "Modellerat/Simulerat";

export interface Case {
  n: number;
  area: Area;
  evidence: Evidence;
  title: string;
  method: string;
  results: { label: string; value: string; type: DataType }[];
  studyType: string;
  infra?: string;
  sources: string[];
  note?: { text: string; sources: string[] };
}

export const CASES: Case[] = [
  {
    n: 1, area: "Elnät", evidence: "Uppmätt", title: "Göteborg Energi – förutsäga avbrott",
    method: "Maskininlärning på elkvalitetsdata, 14 dagars prognoshorisont.",
    results: [
      { label: "Precision", value: "97 %", type: "Uppmätt" },
      { label: "Känslighet", value: "29 %", type: "Uppmätt" },
    ],
    studyType: "Efterhandsvalidering på historiska data (2017–2021). Förutsäger nästan 1/3 av oplanerade avbrott med få falsklarm.",
    infra: "Mätare, historisk avbrottsdata, integration till driftcentral.",
    sources: ["energiforsk889"],
  },
  {
    n: 2, area: "Elnät", evidence: "Uppmätt", title: "Svenska kraftnät – automatiserad balansering",
    method: "Automatiserad balansering på 15 min (införd 4 mars 2025) och ML-prognoser.",
    results: [
      { label: "Förkvalificerad mFRR, SE3", value: "+95 %", type: "Uppmätt" },
      { label: "Förkvalificerad mFRR, SE4", value: "+285 %", type: "Uppmätt" },
    ],
    studyType: "Driftdata/marknadsstatistik dec 2024–mars 2026. Färre pristoppar >1 000 EUR/MWh. Effekten kan ej tillskrivas AI ensamt.",
    sources: ["svkBal"],
  },
  {
    n: 3, area: "Förnybar energi", evidence: "Modellerat/Simulerat", title: "Smart4RES – sol- och vindprognoser",
    method: "ML + väderensembler & all-sky-kameror.",
    results: [
      { label: "Bättre solprognos", value: "9–12 %", type: "Modellerat" },
      { label: "Bättre vindprognos (≤30 min)", value: "7–9 %", type: "Modellerat" },
      { label: "Färre lastavbrott (simulering)", value: ">85 %", type: "Modellerat" },
    ],
    studyType: "Modellerat i testmiljö.",
    sources: ["smart4res"],
  },
  {
    n: 4, area: "Fastigheter", evidence: "Uppmätt", title: "Stena Fastigheter, Göteborg – smart värmestyrning",
    method: "Modellprediktiv styrning (MPC) med digital tvilling.",
    results: [
      { label: "Besparing med MPC", value: "11,0 ± 1,9 kWh/m²·år (~20 %)", type: "Uppmätt" },
      { label: "Enklare styrning", value: "6,1 kWh/m²·år (~9 %)", type: "Uppmätt" },
    ],
    studyType: "Uppmätt fältförsök.",
    sources: ["olsson"],
    note: { text: "Jämförelse: KTH i Uppsala/Juvelen uppmätte 13,2 % lägre värmeenergi. En tysk fältstudie av värmepumpar visade 8–11 % elbesparing / 23 kg CO₂ per byggnad och säsong.", sources: ["kth", "frison"] },
  },
  {
    n: 5, area: "Datacenter", evidence: "Modellerat/Simulerat", title: "ECO-Qube – AI-styrd kylning",
    method: "AI-styrd kylning och lastflytt (<250 kW).",
    results: [
      { label: "Lägre årsenergi", value: "6–7 %", type: "Modellerat" },
      { label: "Lägre kylenergi", value: "34–35 %", type: "Modellerat" },
      { label: "Bättre PUE", value: "8,99–9,79 %", type: "Modellerat" },
    ],
    studyType: "Modellerat.",
    sources: ["ecoqube"],
    note: { text: "Svensk forskning vid RISE ICE i Luleå / Lunds universitet har visat lovande resultat i testmiljö, men fullskaliga europeiska mätningar saknas i oberoende källor.", sources: ["heimerson"] },
  },
];
