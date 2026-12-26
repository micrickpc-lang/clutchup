import {
  ArrowLeft,
  CalendarClock,
  Languages,
  MessageCircle,
  Mic,
  Shield,
} from "lucide-react";
import { StatGrid } from "../../components/player/StatGrid";
import { Avatar } from "../../components/ui/Avatar";
import { telegramChat } from "../../lib/telegram";
import type { PlayerDetails } from "../../types/api";

export function PlayerDetailsPage({
  player,
  close,
}: {
  player: PlayerDetails;
  close: () => void;
}) {
  return (
    <section className="details-page">
      <button className="back-button" onClick={close} aria-label="Назад">
        <ArrowLeft />
      </button>
      <div className="details-hero">
        {player.avatar_url && (
          <img src={player.avatar_url} alt="" aria-hidden />
        )}
        <div />
      </div>
      <div className="details-profile">
        <Avatar
          src={player.avatar_url}
          name={player.faceit_nickname}
          size="xl"
          lazy={false}
        />
        <div>
          <h1>{player.faceit_nickname}</h1>
          <p className={player.is_online ? "online-text" : ""}>
            {player.is_online ? "Онлайн" : "Не в сети"}
          </p>
        </div>
      </div>
      <div className="details-content">
        <StatGrid data={player.statistics} />
        <section className="panel">
          <h2>О себе</h2>
          <p>{player.bio || "Игрок пока ничего не рассказал о себе."}</p>
        </section>
        <section className="panel">
          <h2>Игровой профиль</h2>
          <div className="chips">
            <span>
              <Shield />
              {player.primary_role}
            </span>
            {player.secondary_role && <span>{player.secondary_role}</span>}
            {player.playstyle && <span>{player.playstyle}</span>}
          </div>
        </section>
        {player.preferred_maps.length > 0 && (
          <section className="panel">
            <h2>Любимые карты</h2>
            <div className="map-list">
              {player.preferred_maps.map((map) => (
                <span key={map}>{map}</span>
              ))}
            </div>
          </section>
        )}
        <section className="panel detail-facts">
          {player.microphone != null && (
            <p>
              <Mic />
              Микрофон: {player.microphone ? "есть" : "нет"}
            </p>
          )}
          {player.languages.length > 0 && (
            <p>
              <Languages />
              {player.languages.join(", ")}
            </p>
          )}
          {player.schedule && (
            <p>
              <CalendarClock />
              {player.schedule}
            </p>
          )}
        </section>
        {player.telegram_username && (
          <button
            className="button primary"
            onClick={() => telegramChat(player.telegram_username!)}
          >
            <MessageCircle />
            Написать в Telegram
          </button>
        )}
      </div>
    </section>
  );
}
