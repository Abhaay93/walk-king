import { motion } from "framer-motion";
import { BOSSES, currentBoss } from "@/lib/game";

export function BossBattle({ total, defeated }: { total: number; defeated: number[] }) {
  const boss = currentBoss(total, defeated);
  if (!boss) {
    return (
      <div className="glass rounded-xl p-5">
        <div className="hud-font neon-text mb-2 text-xs uppercase tracking-widest">Boss Battles</div>
        <div className="text-center py-6">
          <div className="text-5xl mb-2">👑</div>
          <div className="hud-font neon-text font-bold">ALL BOSSES DEFEATED</div>
        </div>
      </div>
    );
  }

  const idx = BOSSES.indexOf(boss);
  const floor = idx === 0 ? 0 : BOSSES[idx - 1].km;
  const span = boss.km - floor;
  const dealt = Math.max(0, Math.min(span, total - floor));
  const hpPct = 100 - (dealt / span) * 100;

  return (
    <div className="glass rounded-xl p-5">
      <div className="hud-font neon-text-pink mb-3 text-xs uppercase tracking-widest">
        ⚔ Active Boss
      </div>
      <div className="flex items-center gap-4">
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-6xl"
          style={{ filter: `drop-shadow(0 0 16px ${boss.color})` }}
        >
          {boss.emoji}
        </motion.div>
        <div className="flex-1">
          <div className="hud-font text-lg font-black" style={{ color: boss.color }}>
            {boss.name}
          </div>
          <div className="text-xs text-muted-foreground mb-2">
            Defeat at {boss.km} KM ({(boss.km - total).toFixed(1)} KM remaining)
          </div>
          <div className="relative h-3 rounded-full bg-background/60 overflow-hidden border border-primary/20">
            <motion.div
              initial={{ width: "100%" }}
              animate={{ width: `${hpPct}%` }}
              transition={{ duration: 0.8 }}
              className="absolute inset-y-0 left-0 rounded-full"
              style={{ background: `linear-gradient(90deg, ${boss.color}, #ff5de6)`, boxShadow: `0 0 12px ${boss.color}` }}
            />
          </div>
          <div className="hud-font text-[10px] mt-1 text-muted-foreground">
            HP {Math.round(hpPct)}%
          </div>
        </div>
      </div>
    </div>
  );
}