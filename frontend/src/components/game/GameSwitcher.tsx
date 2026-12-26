import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { GAME_CONFIG, GAME_IDS } from "../../config/games";
import { spring } from "../../motion/tokens";
import type { GameId } from "../../types/api";
import styles from "./GameSwitcher.module.css";
const sweepStyle = {
  position: "absolute",
  zIndex: 8,
  inset: "0 auto 0 0",
  width: "35%",
  pointerEvents: "none",
  background:
    "linear-gradient(90deg,transparent,rgba(96,165,250,.25),transparent)",
  filter: "blur(2px)",
} as const;
export function GameSwitcher({
  value = "cs2",
  onChange = () => undefined,
  onResolved,
}: {
  value?: GameId;
  onChange?: (value: GameId) => void;
  onResolved?: () => void;
}) {
  const [selecting, setSelecting] = useState<GameId | null>(null),
    active = GAME_IDS.indexOf(selecting || value),
    reduced = useReducedMotion();
  return (
    <div className={styles.deck}>
      {GAME_IDS.map((id, index) => {
        const offset = index - active,
          cfg = GAME_CONFIG[id],
          selected = id === (selecting || value);
        return (
          <motion.button
            key={id}
            className={
              styles.card +
              " " +
              styles[id] +
              " " +
              (selected ? styles.active : "")
            }
            animate={
              reduced
                ? { opacity: selected ? 1 : 0.58 }
                : {
                    x: offset * 112,
                    scale: selected ? (selecting ? 1.04 : 1) : 0.87,
                    rotateY: offset * -15,
                    z: selected ? (selecting ? 75 : 58) : -45,
                    opacity: selected ? 1 : 0.52,
                  }
            }
            transition={spring.panel}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              if (id !== value && !selecting) setSelecting(id);
            }}
            aria-pressed={selected}
          >
            <div className={styles.backdrop} />
            <div className={styles.art}>
              <i />
              <i />
              <i />
            </div>
            <div className={styles.copy}>
              <small>{cfg.displayName}</small>
              <strong>{cfg.shortName}</strong>
              <span>{cfg.modes.join(" · ")}</span>
            </div>
            {selected && <motion.em layoutId="game-edge" />}
            {selecting === id && (
              <motion.span
                style={sweepStyle}
                initial={{ x: "-110%" }}
                animate={{ x: "310%" }}
                transition={{ duration: reduced ? 0 : 0.18, ease: "easeOut" }}
                onAnimationComplete={() => {
                  onChange(id);
                  setSelecting(null);
                  onResolved?.();
                }}
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
