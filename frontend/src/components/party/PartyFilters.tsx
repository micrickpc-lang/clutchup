import { GAME_CONFIG } from "../../config/games";
import { useLocale } from "../../i18n/LocaleProvider";
import type { DiscoverFilters, GameId } from "../../types/api";
import styles from "./PartyFilters.module.css";
export function PartyFilters({
  game,
  value,
  onChange,
}: {
  game: GameId;
  value: DiscoverFilters;
  onChange: (value: DiscoverFilters) => void;
}) {
  const modes = GAME_CONFIG[game].modes,
    { t } = useLocale();
  return (
    <div className={styles.filters}>
      <label>
        <span>{t("mode")}</span>
        <select
          value={value.mode || modes[0]}
          onChange={(e) => onChange({ ...value, mode: e.target.value })}
        >
          {modes.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <div role="group" aria-label={t("size")}>
        <span>{t("size")}</span>
        <div>
          {[1, 2, 3, 4].map((x) => (
            <button
              aria-pressed={value.freeSlots === x}
              className={value.freeSlots === x ? styles.active : ""}
              onClick={() => onChange({ ...value, freeSlots: x })}
              key={x}
            >
              +{x}
            </button>
          ))}
        </div>
      </div>
      <label>
        <span>{t("vibe")}</span>
        <input
          type="range"
          value={value.vibe}
          onChange={(e) => onChange({ ...value, vibe: +e.target.value })}
        />
        <small>
          {value.vibe < 40
            ? t("chill")
            : value.vibe > 70
              ? t("tryhard")
              : t("balanced")}
        </small>
      </label>
    </div>
  );
}
