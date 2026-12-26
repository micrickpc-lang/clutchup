import { motion } from "motion/react";
import { useState } from "react";
import type { PartyRequest } from "../../types/api";
import styles from "./InboxItem.module.css";
export function InboxItem({
  request,
  own,
  decide,
}: {
  request: PartyRequest;
  own: boolean;
  decide: (id: number, accept: boolean) => Promise<void>;
}) {
  const [busy, setBusy] = useState(false);
  const act = async (accept: boolean) => {
    if (busy) return;
    setBusy(true);
    try {
      await decide(request.id, accept);
    } finally {
      setBusy(false);
    }
  };
  return (
    <motion.article className={styles.item} layout>
      <div className={styles.avatar}>{request.requester_name.slice(0, 1)}</div>
      <div className={styles.copy}>
        <small>{own ? "YOUR REQUEST" : "JOIN REQUEST"}</small>
        <strong>
          {own
            ? "Request to " + request.party_title
            : request.requester_name + " wants to join"}
        </strong>
        <span>
          {request.party_title} · {request.status}
        </span>
        {request.status === "PENDING" && !own && (
          <div>
            <button disabled={busy} onClick={() => void act(false)}>
              DECLINE
            </button>
            <motion.button
              disabled={busy}
              whileTap={{ scale: 0.97 }}
              onClick={() => void act(true)}
            >
              {busy ? "WORKING..." : "ACCEPT"}
            </motion.button>
          </div>
        )}
      </div>
    </motion.article>
  );
}
