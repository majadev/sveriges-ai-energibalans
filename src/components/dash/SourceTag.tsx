import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { SOURCES, type DataType } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

const typeClass: Record<DataType, string> = {
  Uppmätt: "bg-measured/15 text-measured border-measured/40",
  Estimat: "bg-estimate/15 text-estimate border-estimate/40",
  Modellerat: "bg-modelled/15 text-modelled border-modelled/40",
  Prognos: "bg-forecast/15 text-forecast border-forecast/40",
};

export function TypeBadge({ type }: { type: DataType }) {
  return (
    <span className={cn("inline-flex items-center rounded-sm border px-1.5 py-0.5 text-[11px] font-medium uppercase tracking-wide", typeClass[type])}>
      {type}
    </span>
  );
}

export function SourceList({ ids }: { ids: string[] }) {
  return (
    <ul className="space-y-3">
      {ids.map((id) => {
        const s = SOURCES[id];
        if (!s) return null;
        return (
          <li key={id} className="text-sm">
            <div className="font-medium text-foreground">{s.org}</div>
            <div className="text-muted-foreground">
              <em>{s.title}</em>, {s.year}
            </div>
            <a href={s.url} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-primary underline underline-offset-2">
              {s.linkKind === "direkt" ? "Öppna dokumentet" : `Ingen direktlänk i underlaget – sök på ${new URL(s.url).hostname.replace(/^www\./, "")}`}
              <ExternalLink className="h-3 w-3" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** Datatyp-märkning med källa vid hovring och klick. */
export function SourceTag({ type, sources }: { type?: DataType; sources: string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <HoverCard open={open} onOpenChange={setOpen} openDelay={150} closeDelay={150}>
      <HoverCardTrigger asChild>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="inline-flex items-center gap-1.5 rounded-sm focus-visible:outline-2 focus-visible:outline-ring"
          aria-label={`${type ?? "Källa"} – visa källa`}
        >
          {type && <TypeBadge type={type} />}
          <span className="text-[11px] text-muted-foreground underline decoration-dotted underline-offset-2">källa</span>
        </button>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Källa</div>
        <SourceList ids={sources} />
      </HoverCardContent>
    </HoverCard>
  );
}

export const TERMS = {
  TWh: { name: "TWh – terawattimme", text: "Mäter energi över en tid, oftast ett helt år. 1 TWh är en miljard kilowattimmar. Säger hur mycket el som går åt totalt, men inte hur hårt nätet belastas en viss timme." },
  MW: { name: "MW – megawatt", text: "Mäter effekt: hur mycket el som tas ut i samma ögonblick. Avgör om ledningar och kraftverk räcker till en kall vinterdag när alla behöver el samtidigt." },
  PUE: { name: "PUE – Power Usage Effectiveness", text: "Datacentrets totala el delat med elen till själva datorerna. 1,0 betyder att ingen el går till kylning eller annat. Lägre är bättre." },
  WUE: { name: "WUE – Water Usage Effectiveness", text: "Hur mycket vatten ett datacenter använder per mängd energi, här i kubikmeter per megawattimme (m³/MWh). Lägre är bättre." },
  mFRR: { name: "mFRR – manuell frekvensåterställningsreserv", text: "Reserver som kan öka eller minska elproduktion eller förbrukning på kort varsel för att hålla elnätet i balans." },
} as const;

/** Term med liten infoknapp som förklarar begreppet i klartext. */
export function Term({ t, children }: { t: keyof typeof TERMS; children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const d = TERMS[t];
  return (
    <span className="inline-flex items-baseline gap-0.5 whitespace-nowrap">
      {children ?? t}
      <HoverCard open={open} onOpenChange={setOpen} openDelay={100} closeDelay={150}>
        <HoverCardTrigger asChild>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-label={`Vad betyder ${t}?`}
            className="relative -top-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full border border-primary/50 text-[10px] font-semibold leading-none text-primary normal-case tracking-normal hover:bg-primary/10">
            i
          </button>
        </HoverCardTrigger>
        <HoverCardContent className="w-72 whitespace-normal text-left normal-case tracking-normal">
          <div className="text-sm font-semibold text-foreground">{d.name}</div>
          <p className="mt-1 text-sm font-normal text-muted-foreground">{d.text}</p>
        </HoverCardContent>
      </HoverCard>
    </span>
  );
}
