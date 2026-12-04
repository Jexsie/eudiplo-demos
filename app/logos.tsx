/* The three demos' logos, drawn as in their own apps. Sizes are in design
   pixels of the tile (541 wide) or the list's mini logo (280 wide); the CSS
   scales them with the box. */

export function NeonNightsLogo() {
  return <span className="logo-neon">NEON NIGHTS</span>;
}

export function PearlsLogo({ small = false }: { small?: boolean }) {
  return (
    <span className="logo-pearls">
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
      <img src={small ? "/figma/pearls-monogram-small.svg" : "/figma/pearls-monogram.svg"} alt="" />
      <span>
        <em>The</em> Pearls
      </span>
    </span>
  );
}

export function GovernmentLogo({ small = false }: { small?: boolean }) {
  return (
    <span className="logo-gov">
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
      <img src={small ? "/figma/gov-shield-small.svg" : "/figma/gov-shield.svg"} alt="" />
      <span className="logo-gov-divider" />
      <span className="logo-gov-words">
        <span className="logo-gov-name">Demo Government</span>
        <span className="logo-gov-sub">Federal Test Identity Service</span>
      </span>
    </span>
  );
}

/** Official Open Elements logo, variant for dark backgrounds. */
export function OpenElementsLogo() {
  return (
    <span className="logo-oe" role="img" aria-label="Open Elements">
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
      <img className="logo-oe-mark" src="/figma/oe-mark.svg" alt="" />
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
      <img className="logo-oe-words" src="/figma/oe-wordmark.svg" alt="" />
    </span>
  );
}

/** Inter Medium's arrows, which the Latin subset of the web font leaves out. */
export function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={up ? "M7 17 17 7M8 7h9v9" : "M5 12h14M13 6l6 6-6 6"} />
    </svg>
  );
}
