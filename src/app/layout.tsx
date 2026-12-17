import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "abbezahlen.net | Nico, Minecraft, Twitch und Entwicklung",
  description: "Nico, bekannt als Abbezahlen. Twitch Moderator, Entwickler und Betreiber von Minecraft Servern.",
  metadataBase: new URL("https://abbezahlen.net"),
  openGraph: {
    title: "abbezahlen.net | Abbezahlen",
    description: "Nicos Projekte in Minecraft, Twitch und Softwareentwicklung.",
    url: "https://abbezahlen.net",
    siteName: "abbezahlen.net",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
