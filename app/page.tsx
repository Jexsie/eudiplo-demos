import { connection } from "next/server";
import { demos, resources, type DemoId } from "@/lib/demos";
import { Arrow, GovernmentLogo, NeonNightsLogo, OpenElementsLogo, PearlsLogo } from "./logos";

function Eyebrow({ children, id, large = false }: { children: React.ReactNode; id?: string; large?: boolean }) {
  return (
    <p className={large ? "eyebrow eyebrow-lg" : "eyebrow"} id={id}>
      {children}
    </p>
  );
}

function TileLogo({ id }: { id: DemoId }) {
  if (id === "neon-nights") return <NeonNightsLogo />;
  if (id === "the-pearls") return <PearlsLogo />;
  return <GovernmentLogo />;
}

function MiniLogo({ id }: { id: DemoId }) {
  if (id === "neon-nights") return <NeonNightsLogo />;
  if (id === "the-pearls") return <PearlsLogo small />;
  return <GovernmentLogo small />;
}

/** The credential card next to the title: decoration only. */
function WalletShowpiece() {
  return (
    <div className="showpiece" aria-hidden="true">
      <div className="showpiece-inner">
        <div className="card-behind" />
        <div className="card">
          <div className="card-sheen" />
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
          <img className="card-qr" src="/figma/qr-motif.svg" alt="" />
          <div className="card-mark">
            {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
            <img src="/figma/wallet-icon.svg" alt="" />
          </div>
          <p className="card-kicker">EUDI WALLET</p>
          <p className="card-sub">Verified credential</p>
          <span className="card-redacted r1" />
          <span className="card-redacted r2" />
          <span className="card-redacted r3" />
          <div className="card-seal">
            {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
            <img src="/figma/check.svg" alt="" />
          </div>
          <p className="card-verified">Verified</p>
          <p className="card-note">Only what’s needed is shared</p>
          <span className="card-chip" />
        </div>
      </div>
    </div>
  );
}

export default async function Home() {
  // Demo addresses come from the environment of the running server.
  await connection();
  const list = demos();

  return (
    <main className="page">
      <div className="glows" aria-hidden="true">
        {/* eslint-disable @next/next/no-img-element -- static SVG glows */}
        <img className="glow glow-top" src="/figma/light-top-right.svg" alt="" />
        <img className="glow glow-card" src="/figma/light-card.svg" alt="" />
        <img className="glow glow-mid" src="/figma/light-mid.svg" alt="" />
        <img className="glow glow-lower" src="/figma/light-lower.svg" alt="" />
        <img className="glow glow-gold" src="/figma/light-gold-warmth.svg" alt="" />
        {/* eslint-enable @next/next/no-img-element */}
      </div>

      <section className="wrap hero" aria-labelledby="title">
        <Eyebrow large>Open Elements × EUDIPLO</Eyebrow>
        <h1 id="title">
          EUDI Wallet
          <br />
          Demos
        </h1>
        <p className="subtitle">Three industries. One identity. Client-ready demonstrations.</p>
        <WalletShowpiece />

        <nav className="tiles" aria-label="The demos">
          {list.map((demo) => (
            <a key={demo.id} href={demo.url} target="_blank" rel="noopener noreferrer" className={`tile tile-${demo.id}`}>
              <span className="tile-body">
                {demo.id === "neon-nights" && <span className="tile-glow" />}
                <span className="tile-logo">
                  <TileLogo id={demo.id} />
                </span>
                <span className="tile-caption">{demo.caption}</span>
                <span className="arrow-ring" aria-hidden="true">
                  <Arrow />
                </span>
                {demo.id === "demo-government" && <span className="tile-bar" />}
                <span className="sr-only">Open the {demo.name} demo (opens in a new tab)</span>
              </span>
            </a>
          ))}
        </nav>
        <p className="hint">Click a demo to explore it.</p>
      </section>

      <section className="wrap intro" aria-labelledby="about">
        <Eyebrow id="about">About these demos</Eyebrow>
        <p className="intro-text">
          Three demonstration experiences built by Open Elements, showing what EUDI Wallet integration with EUDIPLO
          looks like in practice, one identity, three industries.
        </p>
      </section>

      <section className="wrap list-section" aria-labelledby="industries">
        <Eyebrow id="industries">One wallet, every industry</Eyebrow>
        <ul className="rows">
          {list.map((demo) => (
            <li key={demo.id}>
              <a href={demo.url} target="_blank" rel="noopener noreferrer" className="row demo-row">
                <span className="row-no">{demo.no}</span>
                <span className={`mini mini-${demo.id}`} aria-hidden="true">
                  <span className="mini-body">
                    <MiniLogo id={demo.id} />
                    {demo.id === "demo-government" && <span className="mini-bar" />}
                  </span>
                </span>
                <span className="row-text">
                  <span className="row-head">
                    <span className="row-name">{demo.name}</span>
                    <span className="row-tag">{demo.tag}</span>
                  </span>
                  <span className="row-desc">{demo.description}</span>
                </span>
                <span className="row-open">
                  Open demo{" "}
                  <span className="row-arrow" aria-hidden="true">
                    <Arrow />
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap list-section try" aria-labelledby="try">
        <Eyebrow id="try">Try it yourself</Eyebrow>
        <ul className="rows">
          {resources.map((resource) => (
            <li key={resource.url}>
              <a href={resource.url} target="_blank" rel="noopener noreferrer" className="row resource-row">
                <span className="row-text">
                  <span className="row-name">{resource.name}</span>
                  <span className="row-desc">{resource.description}</span>
                </span>
                <span className="row-url">
                  <span className="row-url-text">{resource.url.replace(/^https:\/\//, "")}</span>
                  <span className="row-url-arrow" aria-hidden="true">
                    <Arrow up />
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <footer className="wrap attribution">
        <div className="designed-by">
          <span>Designed by</span>
          <a href="https://open-elements.com" className="oe-link">
            <OpenElementsLogo />
          </a>
        </div>
        <p>Design: Open Elements · 2026 · Built on EUDIPLO</p>
      </footer>
    </main>
  );
}
