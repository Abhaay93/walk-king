import { motion } from "framer-motion";
import { ACHIEVEMENTS } from "@/lib/game";

export function Achievements({ unlocked }: { unlocked: string[] }) {
  return (
    <div className="glass rounded-xl p-5">
      <div className="hud-font neon-text mb-3 text-xs uppercase tracking-widest">
        Achievements ({unlocked.length}/{ACHIEVEMENTS.length})
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {ACHIEVEMENTS.map((a) => {
          const got = unlocked.includes(a.id);
          return (
            <motion.div
              key={a.id}
              whileHover={got ? { scale: 1.05 } : {}}
              className={`rounded-lg p-3 text-center border transition ${
                got
                  ? "border-primary/60 bg-primary/10 shadow-[0_0_12px_rgba(93,255,176,0.3)]"
                  : "border-primary/10 bg-background/40 opacity-50"
              }`}
            >
              <div className="text-2xl mb-1">{got ? a.emoji : "🔒"}</div>
              <div className="hud-font text-[10px] font-bold uppercase">{a.name}</div>
              <div className="text-[10px] text-muted-foreground mt-1">{a.desc}</div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}