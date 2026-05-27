import { useState } from "react";
import { motion } from "framer-motion";
import { sounds } from "@/lib/sounds";

export function SetupScreen({ onStart }: { onStart: (km: number, days: number) => void }) {
  const [km, setKm] = useState(1111);
  const [days, setDays] = useState(69);

  return (
    <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass w-full max-w-lg rounded-2xl p-8"
      >
        <div className="mb-6 text-center">
          <div className="hud-font neon-text text-xs mb-2">// SYSTEM INIT</div>
          <h1 className="hud-font neon-text text-3xl font-black uppercase tracking-widest">
            Walking RPG
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Set your quest. Conquer the path. Become legend.
          </p>
        </div>

        <div className="space-y-5">
          <Field label="Target Distance (KM)" value={km} onChange={setKm} min={1} />
          <Field label="Duration (Days)" value={days} onChange={setDays} min={1} />
          <div className="glass rounded-lg p-3 text-center text-sm">
            <span className="text-muted-foreground">Daily target: </span>
            <span className="neon-text font-bold">
              {(km / Math.max(days, 1)).toFixed(2)} KM/day
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              sounds.click();
              onStart(km, days);
            }}
            className="hud-font w-full rounded-lg bg-primary py-3 font-bold uppercase tracking-widest text-primary-foreground pulse-glow"
          >
            ▶ Begin Quest
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

function Field({
  label, value, onChange, min,
}: { label: string; value: number; onChange: (n: number) => void; min: number }) {
  return (
    <div>
      <label className="hud-font mb-2 block text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        type="number"
        min={min}
        value={value}
        onChange={(e) => onChange(Math.max(min, Number(e.target.value) || min))}
        className="hud-font w-full rounded-lg border border-primary/40 bg-background/60 px-4 py-3 text-xl text-primary outline-none transition focus:border-primary focus:shadow-[0_0_16px_rgba(93,255,176,0.4)]"
      />
    </div>
  );
}