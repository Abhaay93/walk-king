import { motion } from "framer-motion";

export function Dashboard({
  total, target, remaining, dailyRequired, daysLeft, streak, xp, level,
  xpInLevel, xpForNext, title, location,
}: {
  total: number; target: number; remaining: number; dailyRequired: number;
  daysLeft: number; streak: number; xp: number; level: number;
  xpInLevel: number; xpForNext: number; title: string; location: string;
}) {
  const pct = Math.min(100, (total / target) * 100);

  return (
    <div className="glass rounded-xl p-5">
      <div className="flex items-start justify-between mb-4 flex-wrap gap-3">
        <div>
          <div className="hud-font neon-text-pink text-xs uppercase tracking-widest">
            {title} • Level {level}
          </div>
          <div className="hud-font neon-text text-2xl font-black uppercase">
            📍 {location}
          </div>
        </div>
        <div className="hud-font text-right">
          <div className="text-xs text-muted-foreground uppercase tracking-wider">Streak</div>
          <div className="text-2xl font-black neon-text-pink">🔥 {streak}</div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between mb-2 hud-font text-xs uppercase tracking-widest">
          <span className="neon-text">{total.toFixed(1)} / {target} KM</span>
          <span className="text-muted-foreground">{pct.toFixed(1)}%</span>
        </div>
        <div className="relative h-4 rounded-full bg-background/60 overflow-hidden border border-primary/30">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-accent to-primary shadow-[0_0_16px_rgba(93,255,176,0.7)]"
          />
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between mb-1 hud-font text-[10px] uppercase tracking-widest">
          <span className="neon-text-pink">XP {xp}</span>
          <span className="text-muted-foreground">{xpInLevel}/{xpForNext} → LVL {level + 1}</span>
        </div>
        <div className="relative h-2 rounded-full bg-background/60 overflow-hidden border border-accent/30">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(xpInLevel / xpForNext) * 100}%` }}
            transition={{ duration: 0.8 }}
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent to-primary shadow-[0_0_8px_rgba(255,93,230,0.7)]"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Stat label="Remaining" value={`${remaining.toFixed(1)} KM`} />
        <Stat label="Days Left" value={`${daysLeft}`} />
        <Stat label="Daily Target" value={`${dailyRequired.toFixed(2)} KM`} />
        <Stat label="Total XP" value={`${xp}`} />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-primary/20 bg-background/40 p-3 text-center">
      <div className="hud-font text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
      <div className="hud-font neon-text text-base font-bold mt-1">{value}</div>
    </div>
  );
}