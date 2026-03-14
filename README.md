# SmartPlaylist

A web-based smart playlist creator for [Navidrome](https://www.navidrome.org/). Build dynamic playlists with advanced filters and save them directly to your Navidrome server.

## Features

- **Filter by genre** — multi-select from your Navidrome library with search
- **Filter by artist** — multi-select with search across your entire collection
- **Year range** — quick presets (70s, 80s, 90s...) or custom slider
- **Song duration** — presets (short, medium, long) or custom range
- **Playlist length** — control how many tracks to include (10-200)
- **Max songs per artist** — avoid artist repetition with a configurable cap
- **Sort options** — random, by title, artist, or year
- **Preview** — see matching tracks before creating the playlist
- **One-click save** — playlist appears instantly in Navidrome

## Quick Start

### Node.js

```bash
git clone https://github.com/dibiax81/navidrone_plugin_smartplaylist.git
cd navidrone_plugin_smartplaylist
npm install
npm start
```

Open **http://localhost:3333** in your browser.

### Docker

```bash
docker build -t smartplaylist .
docker run -d -p 3333:3333 -e NAVIDROME_URL=http://YOUR_NAVIDROME:4533 smartplaylist
```

### Docker Compose

```bash
# Edit docker-compose.yml and set your NAVIDROME_URL
docker-compose up -d
```

## Configuration

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3333` | Port for the web interface |
| `NAVIDROME_URL` | `http://localhost:4533` | Your Navidrome server URL |

Set these as environment variables or in your `docker-compose.yml`.

Alternatively, you can enter the Navidrome server URL directly in the login form (leave the "Server URL" field empty to use the built-in proxy).

## How It Works

SmartPlaylist runs a lightweight Node.js server that:

1. Serves the web interface (single HTML page, no build step)
2. Proxies API requests to Navidrome (solves CORS issues)
3. Uses the [Subsonic API](https://www.subsonic.org/pages/api.jsp) for all communication

Authentication uses the standard Subsonic token method (MD5). Your credentials are never stored on the server — they stay in your browser session only.

## Screenshots

> TODO: Add screenshots here

## Requirements

- [Navidrome](https://www.navidrome.org/) server (any recent version)
- Node.js 18+ (or Docker)

## License

MIT
