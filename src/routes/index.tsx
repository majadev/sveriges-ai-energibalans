import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BookOpen, Search } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { SourceTag, SourceList, TypeBadge } from "@/components/dash/SourceTag";
import { CASES, SOURCES, type Area, type DataType, type Evidence } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

const VIEWS = ["oversikt", "fall", "osakerheter", "beslut"] as const;
type View = (typeof VIEWS)[number];
const VIEW_LABEL: Record<View, string> = {
  oversikt: "1. Översikt",
  fall: "2. Fem AI-fall",
  osakerheter: "3. Osäkerheter",
  beslut: "4. Politiska beslut",
};

const TITLE = "AI:s energiparadox i Sverige och Norden – Beslutsunderlag för politiker inför 2035";
const DESC = "Källmärkt beslutsunderlag om datacenters el-, vatten- och värmeanvändning samt dokumenterade AI-fall i energisystemet.";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { view?: string } => {
    const v = search["view"];
    return typeof v === "string" ? { view: v } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { view: raw } = Route.useSearch();
  const view: View = (VIEWS as readonly string[]).includes(raw ?? "") ? (raw as View) : "oversikt";
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Beslutsunderlag · Energi & digital infrastruktur</p>
          <h1 className="mt-3 max-w-4xl font-serif text-3xl leading-tight text-foreground md:text-4xl">
            AI:s energiparadox i Sverige och Norden
            <span className="block text-muted-foreground">Beslutsunderlag för politiker inför 2035</span>
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            Datatyper: <TypeBadge type="Uppmätt" /> <TypeBadge type="Estimat" /> <TypeBadge type="Modellerat" /> <TypeBadge type="Prognos" />
            <span className="ml-1">Hovra eller klicka på ”källa” för exakt källhänvisning.</span>
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-1 px-6" aria-label="Huvudvyer">
          {VIEWS.map((v) => (
            <Link
              key={v}
              to="/"
              search={{ view: v }}
              className={cn(
                "border-b-2 px-3 py-3 text-sm font-medium transition-colors",
                view === v ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {VIEW_LABEL[v]}
            </Link>
          ))}
          <div className="ml-auto py-2"><SourceModal /></div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">
        {view === "oversikt" && <Overview />}
        {view === "fall" && <Cases />}
        {view === "osakerheter" && <Uncertainties />}
        {view === "beslut" && <Decisions />}
      </main>
      <footer className="border-t py-6 text-center text-xs text-muted-foreground">
        Alla siffror återges enligt angivna källor. Länkar märkta ”Organisationens webbplats” leder till utgivarens startsida där dokumentet kan sökas upp.
      </footer>
    </div>
  );
}

/* ---------- gemensamma byggstenar ---------- */

function Section({ title, lead, children }: { title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="font-serif text-2xl text-foreground">{title}</h2>
      {lead && <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{lead}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Stat({ label, value, unit, type, sources, note }: { label: string; value: string; unit?: string; type: DataType; sources: string[]; note?: string }) {
  return (
    <div className="rounded-md border bg-card p-5">
      <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</div>
      <div className="mt-2 font-serif text-3xl text-foreground">
        {value}
        {unit && <span className="ml-1 text-base text-muted-foreground">{unit}</span>}
      </div>
      {note && <p className="mt-1 text-sm text-muted-foreground">{note}</p>}
      <div className="mt-3"><SourceTag type={type} sources={sources} /></div>
    </div>
  );
}

interface Bar { label: string; value: number; display: string; type: DataType; sources: string[]; range?: [number, number]; tone?: "primary" | "warn" | "muted" }

function BarChart({ bars, max, unit }: { bars: Bar[]; max: number; unit: string }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="space-y-4" role="list">
      {bars.map((b, i) => (
        <div key={b.label} role="listitem" onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}>
          <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2 text-sm">
            <span className="text-foreground">{b.label}</span>
            <span className="flex items-center gap-2">
              <span className="font-semibold tabular-nums text-foreground">{b.display} {unit}</span>
              <SourceTag type={b.type} sources={b.sources} />
            </span>
          </div>
          <div className="relative h-7 rounded-sm bg-muted">
            {b.range && (
              <div
                className="absolute inset-y-1.5 rounded-sm border border-dashed border-forecast/70 bg-forecast/10"
                style={{ left: `${(b.range[0] / max) * 100}%`, width: `${((b.range[1] - b.range[0]) / max) * 100}%` }}
                title={`Osäkerhetsspann ${b.range[0].toLocaleString("sv-SE")}–${b.range[1].toLocaleString("sv-SE")} ${unit}`}
              />
            )}
            <div
              className={cn(
                "absolute inset-y-0 left-0 rounded-sm transition-all",
                b.tone === "warn" ? "bg-destructive/80" : b.tone === "muted" ? "bg-muted-foreground/50" : "bg-primary",
                active === i && "opacity-85",
              )}
              style={{ width: `${Math.max((b.value / max) * 100, 0.6)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- 1. Översikt ---------- */

function Overview() {
  const [scen, setScen] = useState<"låg" | "mellan" | "hög">("mellan");
  const scenVal = { låg: 8.8, mellan: 27.1, hög: 40.9 }[scen];
  return (
    <>
      <Section title="El – global datacenteranvändning" lead="Elanvändningen i världens datacenter beräknas öka kraftigt till 2030, med stort osäkerhetsspann.">
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="rounded-md border bg-card p-6">
            <BarChart
              unit="TWh"
              max={1700}
              bars={[
                { label: "2024 (ca 1,5 % av världens el)", value: 415, display: "415", type: "Estimat", sources: ["iea2025"] },
                { label: "2025", value: 485, display: "485", type: "Estimat", sources: ["iea2025", "iea2026"] },
                { label: "2030 (streckat: spann 833–1 637)", value: 950, display: "945–950", type: "Prognos", sources: ["iea2025", "iea2026"], range: [833, 1637] },
              ]}
            />
          </div>
          <Stat label="Globalt 2030" value="945–950" unit="TWh" type="Prognos" sources={["iea2025", "iea2026"]} note="Osäkerhetsspann 833–1 637 TWh." />
        </div>
      </Section>

      <Section title="Sverige – extrem prognososäkerhet" lead="Svenska kraftnäts tre scenarier för 2050 spänner från 8,8 till 40,9 TWh. Välj scenario för att jämföra med dagens nivå.">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <div className="space-y-4">
            <Stat label="Datacenter i Sverige 2022" value="2,8–3,2" unit="TWh" type="Estimat" sources={["rise"]} note="Ca 2,3 % av elanvändningen." />
            <div className="rounded-md border bg-card p-5">
              <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Scenario 2050</div>
              <div className="mt-3 flex gap-1" role="radiogroup" aria-label="Scenario">
                {(["låg", "mellan", "hög"] as const).map((s) => (
                  <button key={s} role="radio" aria-checked={scen === s} onClick={() => setScen(s)}
                    className={cn("flex-1 rounded-sm border px-2 py-1.5 text-sm capitalize", scen === s ? "border-primary bg-primary text-primary-foreground" : "text-foreground hover:bg-muted")}>
                    {s}
                  </button>
                ))}
              </div>
              <div className="mt-4 font-serif text-3xl text-foreground">{scenVal.toLocaleString("sv-SE")} <span className="text-base text-muted-foreground">TWh</span></div>
              <div className="mt-3"><SourceTag type="Prognos" sources={["svkLma"]} /></div>
            </div>
          </div>
          <div className="rounded-md border bg-card p-6">
            <BarChart
              unit="TWh"
              max={45}
              bars={[
                { label: "2022 (estimat, övre värde)", value: 3.2, display: "2,8–3,2", type: "Estimat", sources: ["rise"], tone: "muted" },
                { label: "2050 – lågt scenario", value: 8.8, display: "8,8", type: "Prognos", sources: ["svkLma"], tone: scen === "låg" ? "primary" : "muted" },
                { label: "2050 – mellanscenario", value: 27.1, display: "27,1", type: "Prognos", sources: ["svkLma"], tone: scen === "mellan" ? "primary" : "muted" },
                { label: "2050 – högt scenario", value: 40.9, display: "40,9", type: "Prognos", sources: ["svkLma"], tone: scen === "hög" ? "primary" : "muted" },
              ]}
            />
          </div>
        </div>
      </Section>

      <Section title="Nätkön och effektpausen" lead="Efterfrågan på anslutning överstiger Sveriges högsta effektuttag.">
        <div className="rounded-md border bg-card p-6">
          <BarChart
            unit="MW"
            max={28000}
            bars={[
              { label: "Tilldelad kapacitet fram till 2035", value: 7150, display: "7 150", type: "Uppmätt", sources: ["svkDec"] },
              { label: "Sveriges högsta effektuttag (ca)", value: 25000, display: "~25 000", type: "Uppmätt", sources: ["svkDec"], tone: "muted" },
              { label: "I kö", value: 26700, display: "26 700", type: "Uppmätt", sources: ["svkDec"], tone: "warn" },
              { label: "– varav datacenter (start 2031–2035)", value: 3750, display: "3 750", type: "Uppmätt", sources: ["svkDec"], tone: "warn" },
            ]}
          />
          <div className="mt-6 rounded-sm border-l-4 border-destructive bg-destructive/5 p-4 text-sm text-foreground">
            <strong>3 december 2026:</strong> Svenska kraftnät pausade besked om nya anslutningar ≥ 50 MW till 30 juni 2027.{" "}
            <SourceTag sources={["svkDec"]} />
          </div>
        </div>
      </Section>

      <Section title="Vatten">
        <div className="grid gap-4 md:grid-cols-3">
          <Stat label="Globalt 2023" value="ca 560" unit="mdr liter/år" type="Estimat" sources={["iea2025"]} note="Ca 25 % direkt kylning, ca 65 % indirekt via elproduktion." />
          <Stat label="Globalt 2030" value="ca 1 200" unit="mdr liter/år" type="Prognos" sources={["iea2025"]} />
          <Stat label="EU-snitt WUE" value="0,58" unit="m³/MWh" type="Uppmätt" sources={["com500"]} note="Spann 0,07–1,28." />
        </div>
      </Section>

      <Section title="Värmeåtervinning – den största outnyttjade resursen">
        <div className="grid gap-4 md:grid-cols-3">
          <Stat label="Tekniskt återvinningsbar värme" value="70–80" unit="%" type="Estimat" sources={["lbnl"]} />
          <Stat label="Återanvänds i EU" value="1,8" unit="%" type="Uppmätt" sources={["com500"]} note="Endast 67 av 770 rapporterande anläggningar." />
          <Stat label="Sverige: restvärme i fjärrvärme" value=">4,5" unit="TWh (2023)" type="Uppmätt" sources={["energiforsk2526"]} note="Mot bedömd potential ca 22 TWh/år." />
        </div>
        <div className="mt-4 rounded-md border bg-card p-6">
          <BarChart unit="TWh/år" max={24} bars={[
            { label: "Använd restvärme i fjärrvärme (2023)", value: 4.5, display: ">4,5", type: "Uppmätt", sources: ["energiforsk2526"] },
            { label: "Bedömd potential", value: 22, display: "ca 22", type: "Estimat", sources: ["energiforsk2526"], tone: "muted" },
          ]} />
        </div>
      </Section>
    </>
  );
}

/* ---------- 2. Fall ---------- */

const AREAS: ("Alla" | Area)[] = ["Alla", "Elnät", "Förnybar energi", "Fastigheter", "Datacenter"];
const EVIDENCE: ("Alla" | Evidence)[] = ["Alla", "Uppmätt", "Modellerat/Simulerat"];

function Chips<T extends string>({ label, options, value, onChange }: { label: string; options: T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-28 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</span>
      {options.map((o) => (
        <button key={o} onClick={() => onChange(o)} aria-pressed={value === o}
          className={cn("rounded-full border px-3 py-1 text-sm", value === o ? "border-primary bg-primary text-primary-foreground" : "bg-card text-foreground hover:bg-muted")}>
          {o}
        </button>
      ))}
    </div>
  );
}

function Cases() {
  const [area, setArea] = useState<"Alla" | Area>("Alla");
  const [ev, setEv] = useState<"Alla" | Evidence>("Alla");
  const list = useMemo(() => CASES.filter((c) => (area === "Alla" || c.area === area) && (ev === "Alla" || c.evidence === ev)), [area, ev]);
  return (
    <Section title="Fem dokumenterade AI-fall" lead="Resultaten har olika enheter och evidensnivå och kan inte summeras rakt av.">
      <div className="mb-6 space-y-3 rounded-md border bg-card p-4">
        <Chips label="Område" options={AREAS} value={area} onChange={setArea} />
        <Chips label="Evidensnivå" options={EVIDENCE} value={ev} onChange={setEv} />
      </div>
      {list.length === 0 && <p className="text-sm text-muted-foreground">Inga fall matchar filtret.</p>}
      <div className="grid gap-5 md:grid-cols-2">
        {list.map((c) => (
          <article key={c.n} className="flex flex-col rounded-md border bg-card p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-muted-foreground">FALL {c.n}</span>
              <span className="rounded-sm bg-secondary px-2 py-0.5 text-secondary-foreground">{c.area}</span>
              <span className="rounded-sm border px-2 py-0.5 text-muted-foreground">{c.evidence}</span>
            </div>
            <h3 className="mt-3 font-serif text-xl text-foreground">{c.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{c.method}</p>
            <dl className="mt-4 divide-y border-y">
              {c.results.map((r) => (
                <div key={r.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2">
                  <dt className="min-w-0 text-sm text-foreground">{r.label}</dt>
                  <dd className="flex items-center gap-2 text-right">
                    <span className="font-semibold tabular-nums text-foreground">{r.value}</span>
                    <SourceTag type={r.type} sources={c.sources} />
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-foreground"><strong>Typ av evidens:</strong> {c.studyType}</p>
            {c.infra && <p className="mt-1 text-sm text-foreground"><strong>Infrastruktur:</strong> {c.infra}</p>}
            {c.note && (
              <div className="mt-3 rounded-sm bg-muted p-3 text-sm text-muted-foreground">
                {c.note.text} <SourceTag sources={c.note.sources} />
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ---------- 3. Osäkerheter ---------- */

const GAPS = [
  { t: "Ingen särredovisning i officiell statistik", d: "Ingen svensk officiell statistik särredovisar datacenter. Alla svenska siffror är estimat eller prognoser.", s: ["rise", "svkLma"] },
  { t: "Vattenanvändningen i Sverige är okänd", d: "Det finns ingen offentlig aggregerad mätning av datacenters vattenanvändning i Sverige.", s: ["com500"] },
  { t: "Ingen uppmätt CO₂-minskning", d: "Inget av de fem AI-fallen redovisar en oberoende uppmätt utsläppsminskning i ton CO₂. Effekten är indirekt via el- och värmebehov.", s: ["energiforsk889", "svkBal", "smart4res", "olsson", "ecoqube"] },
  { t: "Resultaten kan inte summeras", d: "Fallen använder olika enheter (precision %, MWh/%, kWh/m², PUE), så den samlade potentialen kan inte räknas ihop rakt av.", s: ["energiforsk889", "smart4res", "olsson", "ecoqube"] },
];

function Uncertainties() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section title="Osäkerheter & kunskapsluckor" lead="Det här kan beslutsfattare inte utläsa i dag.">
      <div className="divide-y rounded-md border bg-card">
        {GAPS.map((g, i) => (
          <div key={g.t}>
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left hover:bg-muted/50">
              <span className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm text-muted-foreground">{i + 1}</span>
                <span className="font-medium text-foreground">{g.t}</span>
              </span>
              <span className="text-muted-foreground">{open === i ? "−" : "+"}</span>
            </button>
            {open === i && (
              <div className="px-6 pb-5 pl-16 text-sm text-foreground">
                <p>{g.d}</p>
                <div className="mt-2"><SourceTag sources={g.s} /></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- 4. Beslut ---------- */

const DECISIONS = [
  { t: "Gör elanslutning villkorad", what: "Lagkrav för anslutningar ≥ 50 MW att bidra med produktion, lagring eller flexibilitet/begränsning vid ansträngda lägen.",
    why: "26 700 MW står i kö mot 7 150 MW tilldelad kapacitet till 2035 – mer än Sveriges högsta effektuttag (~25 000 MW). Anslutningar ≥ 50 MW är pausade till 30 juni 2027.",
    need: "Lagändring, tydliga tekniska villkor för flexibilitet och samordning mellan Svenska kraftnät och nätägare.", s: ["svkDec"] },
  { t: "Gör värmeåtervinning till villkor", what: "Krav vid tillståndsprövning där fjärrvärme finns, samt kommunalt planinstrument för lokalisering.",
    why: "70–80 % av värmen är tekniskt återvinningsbar, men bara 1,8 % återanvänds i EU. I Sverige används >4,5 TWh restvärme mot en potential på ca 22 TWh/år.",
    need: "Ändrade tillståndsregler, kommunal planering av lokalisering nära fjärrvärmenät och avtalsmodeller med fjärrvärmebolag.", s: ["lbnl", "com500", "energiforsk2526"] },
  { t: "Bygg mätningen först", what: "Obligatorisk månadsmätning och offentlig statistik för datacenter från 1 MW (el, vatten, återvunnen värme) via Energimyndigheten och SCB.",
    why: "Ingen svensk officiell statistik särredovisar datacenter, och prognosen för 2050 spretar mellan 8,8 och 40,9 TWh.",
    need: "Uppdrag till Energimyndigheten och SCB, rapporteringsplikt och resurser för insamling och publicering.", s: ["rise", "svkLma"] },
  { t: "Sätt minimikrav på el och vatten", what: "Tak för PUE och WUE i nivå med bästa teknik.",
    why: "EU-snitt PUE 1,36 och WUE 0,58 m³/MWh, jämfört med bästa nivå <1,2 respektive <0,1.",
    need: "Nationella eller EU-harmoniserade gränsvärden, tillsyn och en övergångsperiod för befintliga anläggningar.", s: ["com500"] },
];

function Decisions() {
  const [open, setOpen] = useState<number>(0);
  const d = DECISIONS[open] ?? DECISIONS[0]!;
  return (
    <Section title="Fyra konkreta politiska beslut fram till 2035" lead="Klicka på ett beslut för att se vad, varför och vad det kräver.">
      <div className="grid gap-3 md:grid-cols-4">
        {DECISIONS.map((x, i) => (
          <button key={x.t} onClick={() => setOpen(i)} aria-pressed={open === i}
            className={cn("rounded-md border p-4 text-left transition-colors", open === i ? "border-primary bg-primary text-primary-foreground" : "bg-card text-foreground hover:bg-muted")}>
            <div className="text-xs font-semibold opacity-70">BESLUT {i + 1}</div>
            <div className="mt-1 font-serif text-lg leading-snug">{x.t}</div>
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-5 rounded-md border bg-card p-6 md:grid-cols-3">
        {[["Vad", d.what], ["Varför", d.why], ["Vad det kräver i praktiken", d.need]].map(([h, b]) => (
          <div key={h}>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{h}</h3>
            <p className="mt-2 text-sm text-foreground">{b}</p>
          </div>
        ))}
        <div className="md:col-span-3"><SourceTag sources={d.s} /></div>
      </div>
    </Section>
  );
}

/* ---------- 5. Källförteckning ---------- */

function SourceModal() {
  const [q, setQ] = useState("");
  const ids = Object.values(SOURCES)
    .filter((s) => `${s.org} ${s.title} ${s.year}`.toLowerCase().includes(q.toLowerCase()))
    .map((s) => s.id);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="inline-flex items-center gap-2 rounded-sm border px-3 py-1.5 text-sm text-foreground hover:bg-muted">
          <BookOpen className="h-4 w-4" /> Fullständig källförteckning
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader><DialogTitle>Fullständig källförteckning</DialogTitle></DialogHeader>
        <label className="flex items-center gap-2 rounded-sm border px-3 py-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Sök organisation, titel eller år" aria-label="Sök källa"
            className="w-full bg-transparent text-sm outline-hidden" />
        </label>
        {ids.length ? <SourceList ids={ids} /> : <p className="text-sm text-muted-foreground">Inga träffar.</p>}
      </DialogContent>
    </Dialog>
  );
}
