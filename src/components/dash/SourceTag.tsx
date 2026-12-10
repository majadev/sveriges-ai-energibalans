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
              {s.linkKind === "direkt" ? "Öppna dokument" : "Organisationens webbplats"}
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
