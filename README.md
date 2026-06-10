# Akira Notifier

> Discord bot that listens to anime episode announcements and forwards them to the [Akira API](https://github.com/akira-api) backend.

Akira Notifier is a lightweight Node.js Discord bot from the Akira group.  
It monitors a specific announcement channel, parses episode messages, and pushes the structured data to the backend via HTTP.

The bot is intentionally minimal — no databases, no queue systems, no bloat.

## Highlights

- TypeScript implementation
- Clear and easy-to-follow code
- Discord.js for gateway events
- Express health check endpoint
- Retry logic with exponential backoff
- Docker Compose support with `cloudflared`

## Run Locally

```bash
npm install
cp .env.example .env   # fill in DISCORD_TOKEN and BACKEND_API_KEY
npm run dev
```

## Build & Start

```bash
npm run build
npm start
```

## Docker Compose

```bash
docker compose up --build
```

Set `DISCORD_TOKEN`, `BACKEND_API_KEY`, and `CLOUDFLARED_TOKEN` in `.env` before starting Compose.

## Without Cloudflare Tunnel

By default, the compose stack runs a `cloudflared` sidecar alongside the bot.

> **Why `cloudflared`?**  
> NAT VPS, no public IP, no open ports. `cloudflared` handles ingress so we do not have to.  
> If your server has a real public IP, skip the tunnel entirely.

To expose the port directly instead, make two changes in `docker-compose.yml`.

**1. Replace `expose` with `ports` on the `bot` service.**

```yaml
# tunnel mode (default) - port stays private, cloudflared handles ingress
expose:
  - "3001"

# direct port mode - bind straight to the host
ports:
  - "3001:3001"
```

**2. Remove or comment out the `cloudflared` service block.**

```yaml
# cloudflared:
#   image: cloudflare/cloudflared:latest
#   container_name: notifier-cloudflared
#   restart: unless-stopped
#   depends_on:
#     - bot
#   command: tunnel --no-autoupdate run --token ${CLOUDFLARED_TOKEN}
#   networks:
#     - akira-net
```

> You can also drop `CLOUDFLARED_TOKEN` from your `.env` — it will not be referenced.

## License

See [LICENSE](LICENSE).
