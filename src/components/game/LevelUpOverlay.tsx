import { AnimatePresence, motion } from "framer-motion";

export function LevelUpOverlay({ show, level, title, onClose }: {
  show: boolean; level: number; title: string; onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.5, rotate: -10, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
            className="glass rounded-2xl p-10 text-center pulse-glow max-w-sm mx-4"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="text-6xl mb-4"
            >
              ⭐
            </motion.div>
            <div className="hud-font neon-text-pink text-xs uppercase tracking-widest">
              Level Up
            </div>
            <div className="hud-font neon-text text-5xl font-black my-3">
              LVL {level}
            </div>
            <div className="hud-font neon-text text-lg uppercase tracking-wider">
              {title}
            </div>
            <button
              onClick={onClose}
              className="hud-font mt-6 rounded-lg bg-primary px-6 py-2 font-bold uppercase tracking-widest text-primary-foreground"
            >
              Continue
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}