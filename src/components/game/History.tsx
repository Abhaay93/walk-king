import type { WalkEntry } from "@/lib/game";

export function History({ entries }: { entries: WalkEntry[] }) {
  const reversed = [...entries].reverse();
  return (
    <div className="glass rounded-xl p-5">
      <div className="hud-font neon-text mb-3 text-xs uppercase tracking-widest">
        Walking History
      </div>
      {reversed.length === 0 ? (
        <div className="text-sm text-muted-foreground text-center py-6">
          No entries yet.
        </div>
      ) : (
        <div className="max-h-56 overflow-y-auto space-y-1.5">
          {reversed.map((e) => (
            <div
              key={e.date}
              className="flex justify-between rounded-md border border-primary/10 bg-background/40 px-3 py-2 text-sm"
            >
              <span className="hud-font text-muted-foreground">{e.date}</span>
              <span className="hud-font neon-text font-bold">{e.km.toFixed(1)} KM</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}