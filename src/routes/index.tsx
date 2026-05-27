import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/hooks/useGameState";
import {
  totalKm,
  xpFromKm,
  levelFromXp,
  titleFor,
  currentLocation,
  BOSSES,
  ACHIEVEMENTS,
  QUOTES,
  streakOf,
  daysElapsed,
} from "@/lib/game";
import { sounds } from "@/lib/sounds";
import { ParticleBackground } from "@/components/game/ParticleBackground";
import { SetupScreen } from "@/components/game/SetupScreen";
import { Dashboard } from "@/components/game/Dashboard";
import { JourneyMap } from "@/components/game/JourneyMap";
import { BossBattle } from "@/components/game/BossBattle";
import { Achievements } from "@/components/game/Achievements";
import { HistoryGraph } from "@/components/game/HistoryGraph";
import { History } from "@/components/game/History";
import { AddKmForm } from "@/components/game/AddKmForm";
import { LevelUpOverlay } from "@/components/game/LevelUpOverlay";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { state, loaded, setup, addKm, markBoss, unlockAchievement, setLevel, reset } = useGameState();
  const [levelUp, setLevelUp] = useState<{ level: number; title: string } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [quote] = useState(() => QUOTES[Math.floor(Math.random() * QUOTES.length)]);

  const total = useMemo(() => totalKm(state), [state]);
  const streak = useMemo(() => streakOf(state.entries), [state.entries]);
  const xp = useMemo(() => xpFromKm(total) + streak * 25, [total, streak]);
  const { level, xpInLevel, xpForNext } = useMemo(() => levelFromXp(xp), [xp]);
  const title = titleFor(level);
  const loc = currentLocation(total);
  const elapsed = state.startDate ? daysElapsed(state.startDate) : 0;
  const daysLeft = Math.max(0, state.targetDays - elapsed);
  const remaining = Math.max(0, state.targetKm - total);
  const dailyRequired = daysLeft > 0 ? remaining / daysLeft : remaining;

  // Level up detection
  useEffect(() => {
    if (!loaded) return;
    if (level > state.lastLevel) {
      sounds.levelUp();
      setLevelUp({ level, title: titleFor(level) });
      setLevel(level);
    }
  }, [level, loaded, state.lastLevel, setLevel]);

  // Boss defeats
  useEffect(() => {
    if (!loaded) return;
    for (const b of BOSSES) {
      if (total >= b.km && !state.defeatedBosses.includes(b.km)) {
        markBoss(b.km);
        sounds.boss();
        showToast(`💀 ${b.name} DEFEATED!`);
      }
    }
  }, [total, loaded, state.defeatedBosses, markBoss]);

  // Achievement unlocks
  useEffect(() => {
    if (!loaded) return;
    for (const a of ACHIEVEMENTS) {
      if (!state.unlockedAchievements.includes(a.id) && a.check(state, total)) {
        unlockAchievement(a.id);
        sounds.achievement();
        showToast(`🏆 ${a.name} unlocked!`);
      }
    }
  }, [total, loaded, state, unlockAchievement]);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast((t) => (t === msg ? null : t)), 3500);
  }

  if (!loaded) {
    return <div className="min-h-screen bg-background" />;
  }

  if (state.targetKm === 0) {
    return (
      <div className="min-h-screen bg-background text-foreground scanline">
        <ParticleBackground />
        <SetupScreen onStart={setup} />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-background text-foreground scanline">
      <ParticleBackground />

      <div className="relative z-10 mx-auto max-w-6xl p-4 sm:p-6 space-y-4">
        {/* Header */}
        <header className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="hud-font neon-text-pink text-[10px] uppercase tracking-[0.3em]">
              // Quest Active
            </div>
            <h1 className="hud-font neon-text text-2xl sm:text-3xl font-black uppercase tracking-widest">
              Walking RPG
            </h1>
          </div>
          <button
            onClick={() => {
              if (confirm("Reset all progress? This cannot be undone.")) {
                sounds.click();
                reset();
              }
            }}
            className="hud-font rounded-lg border border-destructive/40 px-3 py-1.5 text-xs uppercase tracking-widest text-destructive hover:bg-destructive/10"
          >
            ⟲ Reset
          </button>
        </header>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-lg px-4 py-3 text-center text-sm italic text-muted-foreground border-l-4 border-accent"
        >
          "{quote}"
        </motion.div>

        {/* Dashboard */}
        <Dashboard
          total={total}
          target={state.targetKm}
          remaining={remaining}
          dailyRequired={dailyRequired}
          daysLeft={daysLeft}
          streak={streak}
          xp={xp}
          level={level}
          xpInLevel={xpInLevel}
          xpForNext={xpForNext}
          title={title}
          location={loc.name}
        />

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <AddKmForm onAdd={(km) => addKm(km)} />
          <BossBattle total={total} defeated={state.defeatedBosses} />
        </div>

        <JourneyMap total={total} target={state.targetKm} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <HistoryGraph entries={state.entries} />
          <History entries={state.entries} />
        </div>

        <Achievements unlocked={state.unlockedAchievements} />

        <footer className="hud-font text-center text-[10px] uppercase tracking-[0.3em] text-muted-foreground py-6">
          ◆ Walk · Level · Conquer ◆
        </footer>
      </div>

      <LevelUpOverlay
        show={!!levelUp}
        level={levelUp?.level ?? 1}
        title={levelUp?.title ?? ""}
        onClose={() => setLevelUp(null)}
      />

      {/* Toast */}
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass rounded-lg px-5 py-3 neon-border hud-font uppercase tracking-widest text-sm neon-text"
        >
          {toast}
        </motion.div>
      )}
    </div>
  );
}
