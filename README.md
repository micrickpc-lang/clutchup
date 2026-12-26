# ClutchUp

A Telegram Mini App for finding teammates in CS2, VALORANT and Standoff 2. Players filter open parties by game mode, free slots and play style. A join request becomes a membership when the host accepts it.

## Preview the interface

Use Node.js 20 and npm. The development server includes sample players and parties, so you can review the interface without a Telegram bot or database.

```sh
cd frontend
npm ci
npm run dev -- --host 127.0.0.1
```

Open [the demo](http://127.0.0.1:5173/?demo=1). Switch games, open a party and request a place. Demo data is available only in the Vite development build.

## Run the services

The [Compose file](docker-compose.yml) defines PostgreSQL, Redis, the FastAPI backend and the web frontend. Copy [.env.example](.env.example) to `.env` and set `POSTGRES_PASSWORD`, `BOT_TOKEN`, `TELEGRAM_BOT_USERNAME` and `FRONTEND_URL`. Compose assembles the database and Redis URLs. Keep tokens out of the frontend environment.

```sh
docker compose up --build
```

FACEIT is optional for CS2. Configure the client ID, secret and callback URL together to enable profile import. The [Cloudflare Worker](cloudflare-worker) is an optional proxy. Party lifetime defaults to six hours and can be changed with `PARTY_TTL_HOURS`.

## Development checks

Run the following in `frontend/`.

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

For the backend, use a Python 3.11 virtual environment and a dedicated test database. The [CI workflow](.github/workflows) lists the required test variables and service versions.

```sh
cd backend
python -m pip install -r requirements-dev.txt
ruff check .
ruff format --check .
python -m pytest -q
```

Before upgrading an existing deployment, test `alembic upgrade head` against a copy of the database. The party migration backfills game profiles from the earlier CS2 tables and retains legacy records.
