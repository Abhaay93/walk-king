import { motion } from "framer-motion";
import { LOCATIONS } from "@/lib/game";

export function JourneyMap({ total, target }: { total: number; target: number }) {
  const pct = Math.min(100, (total / target) * 100);

  return (
    <div className="glass rounded-xl p-5">
      <div className="hud-font neon-text mb-4 text-xs uppercase tracking-widest">
        Journey Map
      </div>

      <div className="relative pt-6 pb-12">
        <div className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-primary/15" />
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-gradient-to-r from-primary via-accent to-primary shadow-[0_0_12px_rgba(93,255,176,0.8)]"
        />

        <div className="relative flex justify-between">
          {LOCATIONS.map((loc) => {
            const reached = total >= loc.km;
            const isCurrent =
              reached &&
              LOCATIONS.find((l) => l.km > loc.km && total >= l.km) === undefined;
            return (
              <div key={loc.km} className="flex flex-col items-center" style={{ width: 60 }}>
                <motion.div
                  animate={isCurrent ? { scale: [1, 1.15, 1] } : {}}
                  transition={{ repeat: Infinity, duration: 1.6 }}
                  className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full text-2xl ${
                    reached
                      ? "bg-primary/20 neon-border"
                      : "bg-background/60 border border-primary/20"
                  }`}
                >
                  {loc.emoji}
                </motion.div>
                <div className="hud-font mt-2 text-[10px] uppercase tracking-wider text-center text-muted-foreground">
                  {loc.name.split(" — ")[0]}
                </div>
                <div className="hud-font text-[10px] neon-text">{loc.km}km</div>
              </div>
            );
          })}
        </div>

        <motion.div
          initial={false}
          animate={{ left: `calc(${pct}% - 14px)` }}
          transition={{ type: "spring", stiffness: 60, damping: 18 }}
          className="absolute top-1/2 -translate-y-1/2 text-2xl"
          style={{ filter: "drop-shadow(0 0 8px rgba(93,255,176,0.9))" }}
        >
          🚶
        </motion.div>
      </div>
    </div>
  );
}