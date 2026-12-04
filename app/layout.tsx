import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Big_Shoulders, Cormorant_Garamond, Geist_Mono, Inter, Jost } from "next/font/google";
import "./globals.css";

// The page's own type.
const inter = Inter({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });

// The three demos' own wordmarks, as each demo sets them.
// Big Shoulders with the optical-size axis: "Big Shoulders Display" in Figma is opsz 72 (globals.css).
const display = Big_Shoulders({ subsets: ["latin"], axes: ["opsz"], variable: "--font-neon" });
const mono = Geist_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-neon-mono" });
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-pearls",
});
const jost = Jost({ subsets: ["latin"], weight: ["400"], variable: "--font-pearls-sans" });
const atkinson = Atkinson_Hyperlegible_Next({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-gov" });

export const metadata: Metadata = {
  title: "EUDI Wallet Demos · Open Elements × EUDIPLO",
  description:
    "Three demonstration experiences by Open Elements showing EUDI Wallet integration with EUDIPLO: one identity, three industries.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [inter, display, mono, serif, jost, atkinson].map((font) => font.variable).join(" ");
  return (
    <html lang="en" className={fonts}>
      <body>{children}</body>
    </html>
  );
}
