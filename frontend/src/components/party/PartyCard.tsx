import { Mic, Plus } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useLocale } from "../../i18n/LocaleProvider";
import { cardVariants } from "../../motion/variants";
import type { Party } from "../../types/api";
import styles from "./PartyCard.module.css";
export function PartyCard({
  party,
  index = 0,
  onJoin,
  onOpen,
}: {
  party: Party;
  index?: number;
  onJoin: (id: number) => Promise<void>;
  onOpen: (party: Party) => void;
}) {
  const { locale, t } = useLocale(),
    ru = locale === "ru",
    [busy, setBusy] = useState(false),
    requested = party.request_status === "PENDING";
  const join = async () => {
    if (busy || requested) return;
    setBusy(true);
    try {
      await onJoin(party.id);
    } finally {
      setBusy(false);
    }
  };
  return (
    <motion.article
      layoutId={"party-" + party.id}
      className={styles.card}
      custom={index}
      variants={cardVariants}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      <button
        className={styles.main}
        onClick={() => onOpen(party)}
        aria-label={(ru ? "Открыть " : "Open ") + party.title}
      >
        <div className={styles.top}>
          <span>{party.mode}</span>
          <time>{relativeTime(party.created_at, ru)}</time>
        </div>
        <div className={styles.need}>
          <small>{ru ? "Мест" : "Slots"}</small>
          <strong>+{party.free_slots}</strong>
        </div>
        <h3>{party.title}</h3>
        <PartySlots party={party} />
        <div className={styles.meta}>
          {party.mic_required && (
            <span>
              <Mic />
              MIC
            </span>
          )}
          {party.language && <span>{party.language.toUpperCase()}</span>}
          <span>
            {t(
              party.vibe < 40
                ? "chill"
                : party.vibe > 70
                  ? "tryhard"
                  : "balanced",
            )}
          </span>
          {party.rank_min != null && (
            <span>
              {ru ? "РАНГ" : "RANK"} {party.rank_min}
              {party.rank_max != null ? "–" + party.rank_max : "+"}
            </span>
          )}
        </div>
      </button>
      <motion.button
        whileTap={{ scale: 0.97, y: 1 }}
        className={styles.action}
        disabled={busy || requested || party.free_slots === 0}
        onClick={() => void join()}
      >
        {busy
          ? "…"
          : requested
            ? ru
              ? "Заявка отправлена"
              : "Requested"
            : party.free_slots === 0
              ? ru
                ? "Мест нет"
                : "Full"
              : ru
                ? "Отправить заявку"
                : "Request to join"}
      </motion.button>
    </motion.article>
  );
}
function PartySlots({ party }: { party: Party }) {
  return (
    <div className={styles.slots}>
      <div>
        {party.members.map((member) => (
          <span key={member.user_id}>
            {member.avatar_url ? (
              <img src={member.avatar_url} alt={member.display_name} />
            ) : (
              <b>{member.display_name.slice(0, 1)}</b>
            )}
          </span>
        ))}
        {Array.from({ length: party.free_slots }, (_, index) => (
          <i key={index}>
            <Plus />
          </i>
        ))}
      </div>
      <strong>
        {party.current_members} / {party.capacity}
      </strong>
    </div>
  );
}
function relativeTime(value: string, ru: boolean) {
  const minutes = Math.max(
    0,
    Math.floor((Date.now() - new Date(value).getTime()) / 60000),
  );
  return minutes < 1
    ? ru
      ? "Сейчас"
      : "Now"
    : new Intl.RelativeTimeFormat(ru ? "ru" : "en", { style: "short" }).format(
        minutes < 60 ? -minutes : -Math.floor(minutes / 60),
        minutes < 60 ? "minute" : "hour",
      );
}
