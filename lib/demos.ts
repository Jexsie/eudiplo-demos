import "server-only";

export type DemoId = "neon-nights" | "the-pearls" | "demo-government";

export type Demo = {
  id: DemoId;
  no: string;
  name: string;
  /** Small caps label next to the name in the list. */
  tag: string;
  /** Caption on the tile at the top of the page. */
  caption: string;
  description: string;
  url: string;
};

/** Where each demo runs. Set per deployment; the defaults are the local dev ports. */
function demoUrl(variable: string, fallback: string) {
  const value = process.env[variable]?.trim();
  return value ? value.replace(/\/+$/, "") : fallback;
}

export function demos(): Demo[] {
  return [
    {
      id: "neon-nights",
      no: "01",
      name: "Neon Nights",
      tag: "Age verification",
      caption: "01 · Berlin club · 18+ age check",
      description: "The club learns only “over 18” — nothing else.",
      url: demoUrl("NEON_NIGHTS_URL", "http://localhost:3001"),
    },
    {
      id: "the-pearls",
      no: "02",
      name: "The Pearls",
      tag: "Both directions",
      caption: "02 · Luxury hotel · verify & issue",
      description: "Guest identity arrives from the wallet, and the booking is issued back into it.",
      url: demoUrl("THE_PEARLS_URL", "http://localhost:3002"),
    },
    {
      id: "demo-government",
      no: "03",
      name: "Demo Government",
      tag: "The starting point",
      caption: "03 · Government test ID issuer",
      description: "Issues a test ID into the wallet, standing in for a national authority.",
      url: demoUrl("DEMO_GOVERNMENT_URL", "http://localhost:3000"),
    },
  ];
}

export const resources = [
  {
    name: "EUDI Wallet Explorer",
    description:
      "Browse the national wallets across the EU ecosystem and see what you can verify and issue in each country.",
    url: "https://paradym.id/country-explorer",
  },
  {
    name: "Paradym Mobile Wallet",
    description: "Download the wallet to run these demos yourself.",
    url: "https://paradym.id/products/paradym-mobile-wallet",
  },
];
