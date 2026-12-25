# vpseal-phone

Static website on **[phone.cm-lab.online](https://phone.cm-lab.online)**, served by nginx behind Traefik.
Based on [vpseal-island](https://github.com/Deathvanos/vpseal-island).

Requires **[vpseal](https://github.com/Deathvanos/vpseal)** installed and running
(Traefik, `proxy` network, shared middlewares).

## Installation

1. DNS: A record `phone` → server IP.
2. On the server:

```bash
git clone https://github.com/Deathvanos/vpseal-phone /srv/website/vpseal-phone
cd /srv/website/vpseal-phone && docker compose up -d
```

The HTTPS certificate is issued automatically.

## Maintenance

- Edit the content: change `src/`, commit, push, then `git pull` on the server.
- Logs: `docker logs phone`.
- The `static-csp` middleware forbids inline scripts and external files: keep JavaScript and fonts in `src/`.

## License

GNU General Public License v3.0, see [LICENSE](LICENSE).
