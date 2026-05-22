import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Figtree } from "next/font/google";



export const metadata: Metadata = {
  title: 'ECO Stampa - Regeneracja Tuszy i Tonerów',
  description: 'ECO Stampa: Lider regeneracji tuszy i tonerów. Najwyższa jakość, ekologia i oszczędność dla Twojego biura. Sprawdź naszą ofertę!',
  openGraph: {
    "title": "ECO Stampa - Profesjonalna Regeneracja Tonerów",
    "description": "Oszczędzaj środowisko i pieniądze z ECO Stampa.",
    "siteName": "ECO Stampa"
  },
};

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${figtree.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
