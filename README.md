# EUDI Wallet Demos

Landing page for the three EUDI Wallet demos that Open Elements built on
[EUDIPLO](https://github.com/EUDIPLO/eudiplo):

| Demo | What it shows | Default address |
| --- | --- | --- |
| Neon Nights (urban-entertainment) | Age verification: the club learns only "over 18" | http://localhost:3001 |
| The Pearls (the-pearls) | Guest identity from the wallet, booking issued back into it | http://localhost:3002 |
| Demo Government (demo-gov-issuer) | Issues a test ID into the wallet | http://localhost:3000 |

Design: Figma "EUDIPLO Demo Designs", frame "Cover — EUDI Wallet Demos" (node 79:3).

## Run

```bash
npm install
npm run dev          # http://localhost:3003
```

## Configuration

Set the public addresses of the demos (see `.env.example`). They are read on
every request, so a deployment can change them without a rebuild.

| Variable | Default |
| --- | --- |
| `NEON_NIGHTS_URL` | `http://localhost:3001` |
| `THE_PEARLS_URL` | `http://localhost:3002` |
| `DEMO_GOVERNMENT_URL` | `http://localhost:3000` |

## Build

```bash
npm run build && npm start   # port 3003
```
