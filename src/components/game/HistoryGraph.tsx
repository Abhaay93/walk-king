import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import type { WalkEntry } from "@/lib/game";

export function HistoryGraph({ entries }: { entries: WalkEntry[] }) {
  const data = entries.slice(-14).map((e) => ({ date: e.date.slice(5), km: e.km }));

  return (
    <div className="glass rounded-xl p-5">
      <div className="hud-font neon-text mb-3 text-xs uppercase tracking-widest">
        Daily Stats (Last 14)
      </div>
      {data.length === 0 ? (
        <div className="text-center text-sm text-muted-foreground py-10">
          No walks logged yet. Start your journey!
        </div>
      ) : (
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5dffb0" stopOpacity={0.7} />
                  <stop offset="100%" stopColor="#5dffb0" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(93,255,176,0.1)" />
              <XAxis dataKey="date" stroke="#7ad9a8" fontSize={10} />
              <YAxis stroke="#7ad9a8" fontSize={10} />
              <Tooltip
                contentStyle={{
                  background: "rgba(15,20,40,0.95)",
                  border: "1px solid rgba(93,255,176,0.5)",
                  borderRadius: 8,
                  color: "#5dffb0",
                  fontFamily: "Orbitron",
                }}
              />
              <Area type="monotone" dataKey="km" stroke="#5dffb0" strokeWidth={2} fill="url(#g1)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}