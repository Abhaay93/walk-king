import { useEffect, useState, useCallback } from "react";
import {
  STORAGE_KEY,
  defaultState,
  type GameState,
  toISO,
} from "@/lib/game";

export function useGameState() {
  const [state, setState] = useState<GameState>(defaultState);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setState({ ...defaultState(), ...JSON.parse(raw) });
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, loaded]);

  const setup = useCallback((targetKm: number, targetDays: number) => {
    setState({ ...defaultState(), targetKm, targetDays, startDate: toISO(new Date()) });
  }, []);

  const addKm = useCallback((km: number, date: string = toISO(new Date())) => {
    setState((s) => {
      const existing = s.entries.find((e) => e.date === date);
      const entries = existing
        ? s.entries.map((e) => (e.date === date ? { ...e, km: e.km + km } : e))
        : [...s.entries, { date, km }];
      entries.sort((a, b) => a.date.localeCompare(b.date));
      return { ...s, entries };
    });
  }, []);

  const markBoss = useCallback((km: number) => {
    setState((s) => (s.defeatedBosses.includes(km) ? s : { ...s, defeatedBosses: [...s.defeatedBosses, km] }));
  }, []);

  const unlockAchievement = useCallback((id: string) => {
    setState((s) => (s.unlockedAchievements.includes(id) ? s : { ...s, unlockedAchievements: [...s.unlockedAchievements, id] }));
  }, []);

  const setLevel = useCallback((lvl: number) => {
    setState((s) => ({ ...s, lastLevel: lvl }));
  }, []);

  const reset = useCallback(() => setState(defaultState()), []);

  return { state, loaded, setup, addKm, markBoss, unlockAchievement, setLevel, reset };
}