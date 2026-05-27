import { useState } from "react";
import { motion } from "framer-motion";
import { sounds } from "@/lib/sounds";

export function AddKmForm({ onAdd }: { onAdd: (km: number) => void }) {
  const [km, setKm] = useState("");

  const submit = () => {
    const v = parseFloat(km);
    if (!v || v <= 0) return;
    sounds.add();
    onAdd(v);
    setKm("");
  };

  return (
    <div className="glass rounded-xl p-4">
      <div className="hud-font neon-text mb-3 text-xs uppercase tracking-widest">
        + Log Walk
      </div>
      <div className="flex gap-2">
        <input
          type="number"
          step="0.1"
          min="0"
          placeholder="KM walked today"
          value={km}
          onChange={(e) => setKm(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          className="hud-font flex-1 rounded-lg border border-primary/40 bg-background/60 px-4 py-2 text-primary outline-none focus:border-primary focus:shadow-[0_0_12px_rgba(93,255,176,0.4)]"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={submit}
          className="hud-font rounded-lg bg-primary px-5 font-bold uppercase tracking-widest text-primary-foreground"
        >
          Add
        </motion.button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {[1, 2, 5, 10].map((q) => (
          <button
            key={q}
            onClick={() => { sounds.click(); onAdd(q); }}
            className="hud-font rounded-full border border-primary/30 px-3 py-1 text-xs text-primary transition hover:border-primary hover:bg-primary/10"
          >
            +{q} KM
          </button>
        ))}
      </div>
    </div>
  );
}