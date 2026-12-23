# L09 class exercise: dana + professor

## Live addresses
- Site (static files on Cloudflare Workers, the "Pages" part of the exercise): https://agent-card-dana.katereutova71.workers.dev
- Worker (the chef): https://chef-kitchen.katereutova71.workers.dev/?dish=1

## Tunnel
- Address: https://above-announces-titles-toll.trycloudflare.com/hello.html
- When: 2026-12-23, about 16:00 to 16:09 local time (14:00 to 14:09 UTC).
- The tunnel is closed now, so the address returns Error 1033.

## One error we hit and how we fixed it
The first quick tunnel printed an address but could not connect: `cloudflared` reported
`failed to dial to edge with quic: timeout`, and TCP port 7844 did not answer either.
We stopped it and ran the same command again later. The connectivity check then passed
for both QUIC and HTTP/2. The new address also took a few minutes to appear in DNS.

## What I would never expose, and why
I would never put my terminal or my personal files behind a public address, because
anyone who has the link could run commands on my computer or read my data.

## Screenshots
| Site on the partner's phone | Order slip from the Worker |
|---|---|
| <img src="screens/1-site-phone.png" width="300"> | <img src="screens/2-order-slip.png" width="300"> |

| The button works | Tunnel page on the phone |
|---|---|
| <img src="screens/3-button.png" width="300"> | <img src="screens/4-tunnel-phone.png" width="300"> |

| After the tunnel was closed |
|---|
| <img src="screens/5-tunnel-closed.png" width="300"> |

See also [diagram.md](diagram.md) and [ai-usage.md](ai-usage.md).
